import { allPosts } from "contentlayer/generated";

// Pages, feeds and images read posts from here, so a draft is never reachable.
export const publishedPosts = allPosts.filter((post) => post.status === "published");

export const findPublishedPost = (slug: string) => publishedPosts.find((post) => post.slug === slug);
