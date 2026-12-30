import { Metadata } from "next";
import { notFound } from "next/navigation";
import { format, parseISO } from "date-fns";

import { findPublishedPage, publishedPages } from "@/lib/pages";
import { PageHeader } from "@/components/ui/frame";
import { Mdx } from "@/components/mdx";

type Params = { slug: string };

interface PageProps {
  params: Promise<Params>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const page = findPublishedPage(slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export async function generateStaticParams(): Promise<Params[]> {
  return publishedPages.map((page) => ({
    slug: page.slug,
  }));
}

export default async function PagePage(props: PageProps) {
  const { slug } = await props.params;
  const page = findPublishedPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="container max-w-6xl pt-6 pb-10">
      <article className="max-w-3xl">
        <PageHeader
          label="Page"
          title={page.title}
          aside={
            page.lastUpdatedDate && (
              <time dateTime={page.lastUpdatedDate}>
                Updated {format(parseISO(page.lastUpdatedDate), "LLLL d, yyyy")}
              </time>
            )
          }
          className="mb-6"
        />
        {page.description && <p className="mb-10 text-xl text-muted-foreground">{page.description}</p>}
        <div className="prose max-w-none dark:prose-invert prose-headings:mt-8 prose-headings:mb-3 prose-headings:font-heading prose-headings:leading-tight prose-headings:font-bold prose-a:hover:text-accent-foreground prose-headings:prose-a:no-underline">
          <Mdx source={page.body} />
        </div>
      </article>
    </div>
  );
}
