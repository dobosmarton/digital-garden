import Link from "next/link";
import type { Post } from "contentlayer/generated";

import { PostMeta } from "@/components/post-meta";

// Posts as compact rows: title, date and reading time. PostList shows them with descriptions and
// tags. `data-detect-item` lets the home page detector frame a row on hover.
export function PostRows({ posts }: { posts: Post[] }) {
  return (
    <ul className="list-none divide-y divide-foreground/10 p-0">
      {posts.map((post) => (
        <li key={post.slug} data-detect-item="post_preview" data-detect-name={post.title}>
          <Link
            href={`/posts/${post.slug}`}
            className="group block rounded-md py-4 no-underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <h3 className="font-heading text-lg leading-snug font-bold text-pretty text-foreground transition-colors group-hover:text-accent-foreground">
              {post.title}
            </h3>
            <PostMeta className="mt-1" publishedDate={post.publishedDate} readTimeMinutes={post.readTimeMinutes} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
