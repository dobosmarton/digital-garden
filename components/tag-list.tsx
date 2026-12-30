import Link from "next/link";

import { cn } from "@/lib/utils";

// A post's tags as outlined pills, each linking to its tag page. The links sit above the
// stretched title link of a post card (see post-preview.tsx), so both stay clickable.
export function TagList({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn("flex list-none flex-wrap gap-2 p-0", className)}>
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/tags/${encodeURIComponent(tag)}`}
            // Lists show dozens of tags; prefetching every one would flood the server.
            prefetch={false}
            className="relative z-10 inline-block rounded-full border border-foreground/15 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-accent-foreground/40 hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
