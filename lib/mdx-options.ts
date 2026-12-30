import type { EvaluateOptions } from "@mdx-js/mdx";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

const prettyCode = {
  // Both themes ship as CSS variables (--shiki-light / --shiki-dark); globals.css
  // picks one per color scheme. The card supplies the background.
  theme: { light: "github-light-high-contrast", dark: "github-dark" },
  keepBackground: false,
  // Unlabelled fences still get the figure wrapper, so every block has a header strip.
  defaultLang: { block: "plaintext" },
} satisfies PrettyCodeOptions;

export const mdxOptions = {
  // Only $$...$$ is math: single dollars are prices in prose ("$3.00 ... $0.30"), and
  // remark-math would otherwise render the text between them as a formula.
  remarkPlugins: [remarkGfm, [remarkMath, { singleDollarTextMath: false }]],
  rehypePlugins: [
    rehypeKatex,
    rehypeSlug,
    [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["anchor-heading-link"] } }],
    [rehypePrettyCode, prettyCode],
  ],
} satisfies Partial<EvaluateOptions>;
