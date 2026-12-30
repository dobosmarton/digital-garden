"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PostHeading } from "@/types";

import { subscribeToScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";

// Pixels from the top of the viewport.
const READING_LINE = 128;

type TableOfContentsProps = {
  chapters: PostHeading[];
};

export function TableOfContents({ chapters }: TableOfContentsProps) {
  const [activeSlug, setActiveSlug] = useState("");

  // The active section is the last heading at or above the reading line. A heading reached
  // from a link stops at its scroll margin (6rem), just above that line.
  useEffect(() => {
    const headings = chapters
      .map((chapter) => document.getElementById(chapter.slug))
      .filter((element): element is HTMLElement => element !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      const active = headings.findLast((heading) => heading.getBoundingClientRect().top <= READING_LINE);
      setActiveSlug(active?.id ?? "");
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    const unsubscribeFromScroll = subscribeToScroll(schedule);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      unsubscribeFromScroll();
      window.removeEventListener("resize", schedule);
    };
  }, [chapters]);

  return (
    <nav aria-label="Table of contents">
      <ol className="list-none space-y-0.5 border-l border-foreground/10 text-sm">
        {chapters.map(({ slug, text, heading: level }) => (
          <li key={slug} className="list-none">
            <Link
              href={`#${slug}`}
              aria-current={activeSlug === slug ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 border-transparent py-1 pr-2 pl-3 leading-snug text-muted-foreground transition-colors hover:text-foreground",
                level === 3 && "pl-6",
                level >= 4 && "pl-9",
                activeSlug === slug && "border-accent-foreground font-medium text-foreground"
              )}
            >
              {text.replace(/`/g, "")}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
