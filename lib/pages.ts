import { allPages } from "@/lib/content";

export const publishedPages = allPages.filter((page) => page.status === "published");

export const findPublishedPage = (slug: string) => publishedPages.find((page) => page.slug === slug);
