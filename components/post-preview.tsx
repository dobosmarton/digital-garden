import Link from "next/link";
import { Layers } from "lucide-react";

import type { Post } from "@/lib/content";
import { PostMeta } from "@/components/post-meta";
import { TagList } from "@/components/tag-list";

type PostPreviewProps = {
  post: Post;
};

// The post itself lists every tag; a list stays easier to scan with a few.
const MAX_TAGS = 3;

// The title link stretches over the whole card (`after:inset-0`), so the card is one big
// target while the tags inside it remain links of their own.
const PostPreview = ({ post }: PostPreviewProps) => {
  return (
    <article className="group relative w-full rounded-lg p-4 transition-colors hover:bg-foreground/5 has-[h2_a:focus-visible]:ring-2 has-[h2_a:focus-visible]:ring-ring">
      {post.series && (
        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-accent-foreground/30 bg-accent-foreground/10 px-2.5 py-1 text-xs leading-none font-medium text-accent-foreground">
          <Layers size={13} aria-hidden="true" />
          <span>
            {post.series.title}
            <span className="font-normal">{` · Part ${post.series.order}`}</span>
          </span>
        </span>
      )}
      <h2 className="font-heading text-2xl leading-snug font-bold tracking-tight text-balance text-foreground">
        <Link
          href={`/posts/${post.slug}`}
          className="no-underline outline-hidden transition-colors group-hover:text-accent-foreground after:absolute after:inset-0"
        >
          {post.title}
        </Link>
      </h2>
      <PostMeta className="mt-2" publishedDate={post.publishedDate} readTimeMinutes={post.readTimeMinutes} />
      {post.description && (
        <p className="mt-3 line-clamp-2 text-sm leading-snug text-muted-foreground">{post.description}</p>
      )}
      {post.tags.length > 0 && <TagList tags={post.tags.slice(0, MAX_TAGS)} className="mt-3" />}
    </article>
  );
};

export default PostPreview;
