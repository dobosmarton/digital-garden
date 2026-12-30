import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { PostHeading, PostSeries } from "@/types";
import { allPosts, type Post } from "contentlayer/generated";
import { ArrowLeft } from "lucide-react";

import { BASE_URL, defaultAuthor } from "@/lib/metadata";
import { findPublishedPost, publishedPosts } from "@/lib/posts";
import { blogPostingJsonLd, breadcrumbJsonLd, postUrl, twitterHandle } from "@/lib/seo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BracketLabel } from "@/components/ui/frame";
import { Mdx } from "@/components/mdx";
import NewsletterSubscribe from "@/components/newsletter-subscribe";
import { NextPart } from "@/components/next-part";
import { PostMeta } from "@/components/post-meta";
import { PostReferencesBox } from "@/components/post-references-box";
import { PostSeriesBox } from "@/components/post-series-box";
import { RelatedPosts } from "@/components/related-posts";
import { SocialShare } from "@/components/social-share";
import { TableOfContents } from "@/components/table-of-contents";
import { TagList } from "@/components/tag-list";

type Params = { slug: string };

interface PostProps {
  params: Promise<Params>;
}

// The post's series with all of its parts in order, for the series box. Draft parts are
// included: the box announces them by title, without a link.
function getSeries({ slug, series }: Post): PostSeries | undefined {
  if (!series) return undefined;

  const parts = allPosts
    .filter((post) => post.series?.title === series.title)
    .sort((a, b) => (a.series?.order ?? 0) - (b.series?.order ?? 0))
    .map((post) => ({
      title: post.title,
      slug: post.slug,
      status: post.status,
      isCurrent: post.slug === slug,
    }));

  return { ...series, posts: parts };
}

export async function generateMetadata(props: PostProps): Promise<Metadata> {
  const { slug } = await props.params;
  const post = findPublishedPost(slug);

  if (!post) {
    return {};
  }

  const url = postUrl(post.slug);
  const publishedTime = new Date(post.publishedDate).toISOString();
  const modifiedTime = post.lastUpdatedDate ? new Date(post.lastUpdatedDate).toISOString() : publishedTime;
  const authorName = post.author?.name || defaultAuthor.name;
  const coverImages = post.coverImage
    ? [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }]
    : undefined;

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: authorName, url: defaultAuthor.website }],
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: `${defaultAuthor.name}'s Blog`,
      publishedTime,
      modifiedTime,
      authors: [defaultAuthor.website],
      tags: post.tags,
      ...(coverImages && { images: coverImages }),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: twitterHandle,
      site: twitterHandle,
      ...(coverImages && { images: coverImages }),
    },
  };
}

export async function generateStaticParams(): Promise<Params[]> {
  return publishedPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage(props: PostProps) {
  const { slug } = await props.params;
  const post = findPublishedPost(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = blogPostingJsonLd({
    title: post.title,
    description: post.description,
    slug: post.slug,
    publishedDate: post.publishedDate,
    lastUpdatedDate: post.lastUpdatedDate,
    tags: post.tags,
    coverImage: post.coverImage,
    author: post.author && { name: post.author.name, url: defaultAuthor.website },
  });

  const breadcrumbsJsonLd = breadcrumbJsonLd([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Blog", url: `${BASE_URL}/posts` },
    { name: post.title, url: postUrl(post.slug) },
  ]);

  const series = getSeries(post);
  // Computed fields come out of contentlayer as untyped JSON.
  const headings: PostHeading[] = post.headings;
  const hasToc = headings.length > 1;

  return (
    <div className="pb-10">
      <div className="container grid max-w-6xl grid-cols-1 pt-6 lg:grid-cols-[minmax(0,40rem)_13rem] lg:justify-between lg:gap-x-16">
        <article className="max-w-[40rem] min-w-0">
          <header className="not-prose mb-10">
            <Link
              href="/posts"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              <ArrowLeft size={12} aria-hidden="true" />
              All posts
            </Link>
            <h1 className="mt-6 font-heading text-[2.1rem] leading-[1.12] font-bold tracking-tight text-balance text-foreground sm:text-[2.6rem]">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-5 font-serif text-xl leading-relaxed text-pretty text-slate-600 sm:text-[1.3rem] dark:text-slate-300">
                {post.description}
              </p>
            )}
            <PostMeta
              publishedDate={post.publishedDate}
              lastUpdatedDate={post.lastUpdatedDate}
              readTimeMinutes={post.readTimeMinutes}
              className="mt-6 border-y border-foreground/10 py-2.5"
            />
          </header>
          {hasToc && (
            <div className="not-prose mb-10 lg:hidden">
              <Accordion type="single" collapsible className="border-y border-foreground/10">
                <AccordionItem value="table-of-contents" className="border-b-0">
                  <AccordionTrigger headingLevel="h2" className="py-3 text-sm hover:no-underline">
                    <BracketLabel>Contents</BracketLabel>
                  </AccordionTrigger>
                  <AccordionContent>
                    <TableOfContents chapters={headings} />
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          )}
          {series && (
            <div className="not-prose">
              <PostSeriesBox data={series} />
            </div>
          )}
          <div className="article prose dark:prose-invert">
            <Mdx code={post.body.code} />
          </div>
          {post.tools && post.tools.length > 0 && (
            <div className="not-prose">
              <PostReferencesBox tools={post.tools} />
            </div>
          )}
          <footer className="not-prose mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-6">
            {post.tags && <TagList tags={post.tags} />}
            <SocialShare title={post.title} url={`${BASE_URL}/${post._raw.flattenedPath}`} />
          </footer>
          {series && (
            <div className="not-prose">
              <NextPart series={series} />
            </div>
          )}
        </article>
        {hasToc && (
          <aside className="hidden pt-[3.4rem] lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <BracketLabel className="mb-3 block">On this page</BracketLabel>
              <TableOfContents chapters={headings} />
            </div>
          </aside>
        )}
      </div>
      <div className="container max-w-6xl">
        <RelatedPosts post={post} />
      </div>
      <NewsletterSubscribe
        title="Liked this post?"
        description="Get an email when I publish the next one. No spam, unsubscribe anytime."
        buttonText="Subscribe"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }} />
    </div>
  );
}
