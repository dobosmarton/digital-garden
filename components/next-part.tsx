import Link from "next/link";
import type { PostSeries } from "@/types";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { cellClass, CellHeader, cellHoverClass } from "@/components/ui/frame";

// The way on at the end of a series post. Renders nothing after the last published part.
export function NextPart({ series }: { series: PostSeries }) {
  const nextIndex = series.posts.findIndex((part) => part.isCurrent) + 1;
  const nextPart = series.posts[nextIndex];
  if (nextPart?.status !== "published") return null;

  return (
    <Link
      href={`/posts/${nextPart.slug}`}
      className={cn(
        cellClass,
        cellHoverClass,
        "group mt-10 block no-underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
      )}
    >
      <CellHeader label="Next part" aside={`Part ${nextIndex + 1} of ${series.posts.length}`} />
      <span className="flex items-center justify-between gap-4 px-4 py-5">
        <span className="font-heading text-xl leading-snug font-bold text-balance text-foreground transition-colors group-hover:text-accent-foreground">
          {nextPart.title}
        </span>
        <ArrowRight
          aria-hidden
          className="h-5 w-5 shrink-0 text-accent-foreground transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
