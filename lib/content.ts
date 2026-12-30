// The blog's content: reads every MDX file in content/, checks its frontmatter and adds the
// computed fields. Turbopack inlines the files as text (see `rules` in next.config.js), so an
// edit hot-reloads and nothing is read from disk at runtime.

import "server-only";

import GithubSlugger from "github-slugger";
import { parse } from "yaml";
import { z } from "zod";

const WORDS_PER_MINUTE = 200;

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
const FENCED_CODE = /(```|~~~)[\s\S]*?\1/g;
const HEADING = /\n\n(#{1,6})\s+(.+)/g;
const MDX_COMPONENT = /<([A-Z][A-Za-z]*)\b[\s\S]*?(?:\/>|<\/\1>)/g;

const isoDate = z.iso.date().transform((date) => new Date(date).toISOString());
const status = z.enum(["draft", "published"]);

const seriesSchema = z.strictObject({ title: z.string(), order: z.number() });
const toolSchema = z.strictObject({ slug: z.string(), note: z.string().optional() });
const authorSchema = z.strictObject({ name: z.string(), image: z.string().optional() });

const pageSchema = z.strictObject({
  title: z.string(),
  description: z.string().optional(),
  lastUpdatedDate: isoDate.optional(),
  status,
});

const postSchema = z.strictObject({
  title: z.string(),
  description: z.string().optional(),
  publishedDate: isoDate,
  lastUpdatedDate: isoDate.optional(),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  series: seriesSchema.optional(),
  tools: z.array(toolSchema).default([]),
  author: authorSchema.optional(),
  status,
});

export type Series = z.infer<typeof seriesSchema>;
export type ToolReference = z.infer<typeof toolSchema>;
export type Heading = { level: number; text: string; slug: string };
export type Page = z.infer<typeof pageSchema> & { slug: string; body: string };
export type Post = z.infer<typeof postSchema> & {
  slug: string;
  body: string;
  readTimeMinutes: number;
  headings: Heading[];
};

export const allPosts: Post[] = loadAll(
  import.meta.glob<string>("../content/posts/*.mdx", { eager: true, import: "default" }),
  postSchema
).map((post) => ({
  ...post,
  readTimeMinutes: getReadTimeMinutes(post.body),
  headings: getHeadings(post.body),
}));

export const allPages: Page[] = loadAll(
  import.meta.glob<string>("../content/pages/*.mdx", { eager: true, import: "default" }),
  pageSchema
);

function loadAll<Schema extends z.ZodObject>(files: Record<string, string>, schema: Schema) {
  return Object.entries(files).map(([path, source]) => {
    const [block = "", yaml = ""] = FRONTMATTER.exec(source) ?? [];
    return {
      ...parseFrontmatter(yaml, schema, path.replace("../", "")),
      slug: path.replace(/^.*\/|\.mdx$/g, ""),
      body: source.slice(block.length),
    };
  });
}

function parseFrontmatter<Schema extends z.ZodObject>(yaml: string, schema: Schema, file: string) {
  try {
    return schema.parse(parse(yaml));
  } catch (error) {
    const reason = error instanceof z.ZodError ? z.prettifyError(error) : String(error);
    throw new Error(`Invalid frontmatter in ${file}\n${reason}`, { cause: error });
  }
}

// MDX components (charts, figures) carry data and props, not prose, so they don't count.
function getReadTimeMinutes(body: string): number {
  const words = body.replace(MDX_COMPONENT, " ").split(/\s+/).filter(Boolean);
  return Math.ceil(words.length / WORDS_PER_MINUTE);
}

// Same slugger as rehype-slug, so the table of contents links match the rendered anchors.
// Code blocks go first: "##" inside a sample is not a heading.
function getHeadings(body: string): Heading[] {
  const slugger = new GithubSlugger();
  return Array.from(body.replace(FENCED_CODE, "").matchAll(HEADING), ([, hashes, text]) => ({
    level: hashes.length,
    text,
    slug: slugger.slug(text),
  }));
}
