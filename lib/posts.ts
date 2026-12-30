import { allPosts, type Post } from "@/lib/content";

// Pages, feeds and images read posts from here, so a draft is never reachable.
export const publishedPosts = allPosts.filter((post) => post.status === "published");

export const findPublishedPost = (slug: string) => publishedPosts.find((post) => post.slug === slug);

export type TagCount = { tag: string; count: number };

// Every tag used by the posts, most used first.
export function countTags(posts: Post[]): TagCount[] {
  const counts = new Map<string, number>();
  for (const tag of posts.flatMap((post) => post.tags)) {
    counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return Array.from(counts, ([tag, count]) => ({ tag, count })).sort(
    (a, b) => b.count - a.count || a.tag.localeCompare(b.tag)
  );
}

// Sort posts newest-first, keeping a series together with its latest part first.
// A series is anchored to its most recent part (so it bubbles up by recency), and
// parts within it sort descending — the latest part leads the group.
export const sortPosts = (posts: Post[]): Post[] => {
  const dateOf = (p: Post) => new Date(p.lastUpdatedDate || p.publishedDate).getTime();

  const seriesAnchor = new Map<string, number>();
  for (const post of posts) {
    const title = post.series?.title;
    if (!title) continue;
    seriesAnchor.set(title, Math.max(seriesAnchor.get(title) ?? -Infinity, dateOf(post)));
  }

  const anchorOf = (p: Post) => (p.series?.title ? seriesAnchor.get(p.series.title)! : dateOf(p));

  return [...posts].sort((a, b) => {
    const byAnchor = anchorOf(b) - anchorOf(a);
    if (byAnchor !== 0) return byAnchor;

    const aTitle = a.series?.title;
    const bTitle = b.series?.title;
    // same series → latest part first (descending)
    if (aTitle && aTitle === bTitle) return Number(b.series!.order) - Number(a.series!.order);
    // different series sharing an anchor date → keep each grouped, stable by title
    if (aTitle && bTitle) return aTitle.localeCompare(bTitle);
    // fall back to own date, newest first
    return dateOf(b) - dateOf(a);
  });
};
