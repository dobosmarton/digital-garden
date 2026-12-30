import Link from "next/link";
import { allPages } from "contentlayer/generated";
import { ArrowRight } from "lucide-react";

import siteMetadata from "@/lib/metadata";
import { publishedPosts } from "@/lib/posts";
import { sortPosts } from "@/lib/utils";
import { SectionLabel } from "@/components/ui/frame";
import { FeaturedPost } from "@/components/featured-post";
import { HomeHero } from "@/components/home-hero";
import { Mdx } from "@/components/mdx";
import NewsletterSubscribe from "@/components/newsletter-subscribe";
import { PostRows } from "@/components/post-rows";

const findAboutPage = () => allPages.find((page) => page.slug === "about" && page.status === "published");

export default function Home() {
  const aboutPage = findAboutPage();
  const [latestPost, ...morePosts] = sortPosts(publishedPosts).slice(0, siteMetadata.postsOnHomePage);

  return (
    <div className="pb-10">
      <HomeHero title="Hi, I am Marton." subtitle="I build things on the internet and write about software.">
        <FeaturedPost post={latestPost} />
        <SectionLabel className="mt-10 mb-2">More posts</SectionLabel>
        <PostRows posts={morePosts} />
        <Link
          href="/posts"
          className="mt-4 inline-flex items-center py-2 text-sm text-accent-foreground underline-offset-4 hover:underline"
        >
          See all {publishedPosts.length} posts <ArrowRight aria-hidden className="ml-2 h-4 w-4" />
        </Link>
      </HomeHero>
      <NewsletterSubscribe
        title="I also write deep dives in email"
        description="I write about software engineering — building things on the internet, working with AI, and the messy parts no one explains. New posts straight to your inbox. Unsubscribe whenever."
        buttonText="Send me the emails"
      />
      {aboutPage && (
        <div className="container max-w-6xl">
          <SectionLabel className="mb-6">About</SectionLabel>
          <h2 className="mb-8 font-heading text-4xl font-bold">Who&apos;s this guy again?</h2>
          <div className="justify-between">
            <article className="prose max-w-5xl dark:prose-invert prose-headings:mt-8 prose-headings:mb-3 prose-headings:font-heading prose-headings:leading-tight prose-headings:font-bold prose-a:hover:text-accent-foreground prose-headings:prose-a:no-underline">
              <Mdx code={aboutPage.body.code} />
              <Link
                href="/now"
                className="mt-10 flex items-center py-2 text-sm text-accent-foreground underline-offset-4 hover:text-muted-foreground hover:underline"
              >
                See what I&apos;m up to now <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </article>
          </div>
        </div>
      )}
    </div>
  );
}
