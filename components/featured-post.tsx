import Link from "next/link";
import type { Post } from "contentlayer/generated";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { cellClass, CellHeader, cellHoverClass } from "@/components/ui/frame";
import { PostMeta } from "@/components/post-meta";

// The newest post, as the one large card on the home page.
export function FeaturedPost({ post }: { post: Post }) {
  return (
    <article data-detect="latest-post">
      <Link
        href={`/posts/${post.slug}`}
        className={cn(
          cellClass,
          cellHoverClass,
          "group block no-underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        )}
      >
        <CellHeader label="Latest post" aside={post.series && `${post.series.title} · Part ${post.series.order}`} />
        <div className="p-5 sm:p-7">
          <h2 className="font-heading text-2xl leading-tight font-bold tracking-tight text-balance text-foreground transition-colors group-hover:text-accent-foreground sm:text-4xl">
            {post.title}
          </h2>
          {post.description && <p className="mt-3 line-clamp-3 text-muted-foreground">{post.description}</p>}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <PostMeta publishedDate={post.publishedDate} readTimeMinutes={post.readTimeMinutes} />
            <span className="flex items-center gap-1 text-sm text-accent-foreground">
              Read the post
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
