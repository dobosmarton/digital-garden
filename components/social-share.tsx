import type { ReactNode } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

import { twitterHandle } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BrandIcon } from "@/components/brand-icon";

type SocialShareProps = {
  url: string;
  title: string;
};

type ShareTarget = {
  label: string;
  href: string;
  icon: ReactNode;
};

const iconClass = "mr-2 h-3 w-3";

// Titles hold characters like "&" that would end the parameter early if left unencoded.
const withQuery = (base: string, params: Record<string, string>) => `${base}?${new URLSearchParams(params)}`;

const getShareTargets = ({ url, title }: SocialShareProps): ShareTarget[] => [
  {
    label: "X (formerly Twitter)",
    href: withQuery("https://twitter.com/intent/tweet", { url, text: `${title} via ${twitterHandle}` }),
    icon: <BrandIcon name="x" className={iconClass} />,
  },
  {
    label: "Facebook",
    href: withQuery("https://www.facebook.com/sharer/sharer.php", { u: url }),
    icon: <BrandIcon name="facebook" className={iconClass} />,
  },
  {
    label: "LinkedIn",
    href: withQuery("https://www.linkedin.com/sharing/share-offsite/", { url }),
    icon: <BrandIcon name="linkedin" className={iconClass} />,
  },
  {
    label: "Hacker News",
    href: withQuery("https://news.ycombinator.com/submitlink", { u: url, t: title }),
    icon: <BrandIcon name="ycombinator" className={iconClass} />,
  },
  {
    label: "Email",
    // Mail apps show URLSearchParams' "+" literally, so spaces have to be %20 here.
    href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
    icon: <Mail className={iconClass} />,
  },
];

export const SocialShare = ({ url, title }: SocialShareProps) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="outline" className="border-foreground/10 bg-card">
        Share
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuLabel>Share Post</DropdownMenuLabel>
      <DropdownMenuSeparator />
      {getShareTargets({ url, title }).map(({ label, href, icon }) => (
        <DropdownMenuItem key={label} asChild>
          <Link href={href} rel="noreferrer noopener" target="_blank">
            {icon}
            {label}
          </Link>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
