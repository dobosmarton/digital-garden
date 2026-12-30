import { MetadataRoute } from "next";

import { BASE_URL } from "@/lib/metadata";
import { publishedPages } from "@/lib/pages";
import { countTags, publishedPosts } from "@/lib/posts";
import { postUrl, tagUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const tags = countTags(publishedPosts).map(({ tag }) => ({
    url: tagUrl(tag),
    lastModified: now,
  }));
  const posts = publishedPosts.map((post) => ({
    url: postUrl(post.slug),
    lastModified: post.lastUpdatedDate || post.publishedDate,
  }));
  const pages = publishedPages.map((page) => ({
    url: `${BASE_URL}/${page.slug}`,
    lastModified: page.lastUpdatedDate ? new Date(page.lastUpdatedDate) : now,
  }));
  return [
    {
      url: BASE_URL,
      lastModified: now,
    },
    {
      url: `${BASE_URL}/social`,
      lastModified: now,
    },
    ...pages,
    {
      url: `${BASE_URL}/posts`,
      lastModified: now,
    },
    ...posts,
    {
      url: `${BASE_URL}/tags`,
      lastModified: now,
    },
    ...tags,
  ];
}
