import Link from "next/link";
import type { Post } from "contentlayer/generated";

import { publishedPosts } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { cellClass, CellFooter, cellHoverClass, SectionLabel } from "@/components/ui/frame";

const MAX_POSTS = 3;

const countSharedTags = (a: Post, b: Post) => (a.tags ?? []).filter((tag) => b.tags?.includes(tag)).length;

// The other parts of a series are left out: the series box and the next-part link cover them.
const isSameSeries = (a: Post, b: Post) => a.series !== undefined && a.series.title === b.series?.title;

const findRelatedPosts = (post: Post) =>
  publishedPosts
    .filter((candidate) => candidate.slug !== post.slug && !isSameSeries(post, candidate))
    .map((candidate) => ({ candidate, sharedTags: countSharedTags(post, candidate) }))
    .filter(({ sharedTags }) => sharedTags > 0)
    .sort((a, b) => b.sharedTags - a.sharedTags || b.candidate.publishedDate.localeCompare(a.candidate.publishedDate))
    .slice(0, MAX_POSTS)
    .map(({ candidate }) => candidate);

export const RelatedPosts = ({ post }: { post: Post }) => {
  const relatedPosts = findRelatedPosts(post);
  if (relatedPosts.length === 0) return null;

  return (
    <section aria-labelledby="related-posts-heading" className="not-prose mt-16">
      <SectionLabel id="related-posts-heading" className="mb-5">
        Related posts
      </SectionLabel>
      <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {relatedPosts.map((related) => (
          <li key={related.slug} className="list-none">
            <Link
              href={`/posts/${related.slug}`}
              className={cn(cellClass, cellHoverClass, "group flex h-full flex-col no-underline")}
            >
              <div className="p-4">
                <h3 className="m-0 font-heading text-lg leading-snug font-bold text-foreground transition-colors group-hover:text-accent-foreground">
                  {related.title}
                </h3>
                {related.description && (
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{related.description}</p>
                )}
              </div>
              <CellFooter className="mt-auto">{related.readTimeMinutes} min read</CellFooter>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
