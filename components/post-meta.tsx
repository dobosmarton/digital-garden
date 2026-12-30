import { format, parseISO } from "date-fns";

import { cn } from "@/lib/utils";
import { monoLabel } from "@/components/ui/frame";

type PostMetaProps = {
  publishedDate: string;
  lastUpdatedDate?: string;
  readTimeMinutes: number;
  className?: string;
};

const formatDate = (date: string) => format(parseISO(date), "LLLL d, yyyy");

// The date and reading time line of a post, the same in lists and on the post itself.
export function PostMeta({ publishedDate, lastUpdatedDate, readTimeMinutes, className }: PostMetaProps) {
  return (
    <p className={cn(monoLabel, "flex flex-wrap items-center gap-x-3 gap-y-1", className)}>
      <time dateTime={publishedDate}>{formatDate(publishedDate)}</time>
      {lastUpdatedDate && (
        <>
          <span aria-hidden>·</span>
          <span>
            Updated <time dateTime={lastUpdatedDate}>{formatDate(lastUpdatedDate)}</time>
          </span>
        </>
      )}
      <span aria-hidden>·</span>
      <span>{readTimeMinutes} min read</span>
    </p>
  );
}
