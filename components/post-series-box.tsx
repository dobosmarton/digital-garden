import type { PostSeries, SeriesItem } from "@/types";

import { cn } from "@/lib/utils";
import { cellClass, CellHeader } from "@/components/ui/frame";
import { SeriesLanding, SeriesLink } from "@/components/series-nav";

type PostSeriesBoxProps = {
  data: PostSeries;
};

const partNumber = (index: number) => String(index + 1).padStart(2, "0");

// The current part is plain text, a published one links to its post, a draft is only announced.
function PartTitle({ part }: { part: SeriesItem }) {
  if (part.isCurrent) {
    return (
      <span aria-current="page" className="relative font-medium text-foreground">
        {part.title}
      </span>
    );
  }
  if (part.status === "published") {
    return (
      <SeriesLink
        href={`/posts/${part.slug}`}
        className="relative text-muted-foreground transition-colors hover:text-accent-foreground"
      >
        {part.title}
      </SeriesLink>
    );
  }
  return <span className="relative text-muted-foreground/70">{part.title}</span>;
}

// The series card: a cell with the series name in its header. Moving between parts keeps the box
// in place and slides the current-part marker (see series-nav.tsx); both carry view-transition
// names for that.
export const PostSeriesBox = ({ data }: PostSeriesBoxProps) => {
  const currentIndex = data.posts.findIndex((part) => part.isCurrent);
  const currentSlug = data.posts[currentIndex]?.slug ?? "";

  return (
    <aside
      data-series-box
      className="mb-10"
      aria-label={`Series: ${data.title}`}
      style={{ viewTransitionName: "series-box" }}
    >
      <SeriesLanding slug={currentSlug} />
      <div className={cellClass}>
        <CellHeader label={data.title} aside={`Part ${currentIndex + 1} of ${data.posts.length}`} />
        <ol className="space-y-1 px-2 py-3">
          {data.posts.map((part, index) => (
            <li key={part.slug} className="relative flex items-baseline gap-3 rounded-md px-2 py-1.5 text-sm">
              {part.isCurrent && (
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-r-md bg-accent-foreground/[0.07] shadow-[inset_2px_0_0_hsl(var(--accent-foreground))]"
                  style={{ viewTransitionName: "series-active" }}
                />
              )}
              <span
                className={cn(
                  "relative font-mono text-[11px] tabular-nums",
                  part.isCurrent ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {partNumber(index)}
              </span>
              <PartTitle part={part} />
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
};
