"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

// Pages people read top to bottom (posts, /about). There the grid lines stay out of the text
// column; the home page and the lists keep the full backdrop.
const isReadingPage = (pathname: string) => pathname !== "/" && pathname !== "/posts" && !pathname.startsWith("/tags");

// The site's still backdrop: a hairline grid, partly lit in the accent color, and two soft color
// glows. All of it is CSS (globals.css, `.site-bg`).
export function SiteBackground() {
  const reading = isReadingPage(usePathname());

  return (
    <div aria-hidden className={cn("site-bg", reading && "site-bg-reading")}>
      <div className="site-bg-glow site-bg-glow-a" />
      <div className="site-bg-glow site-bg-glow-b" />
      <div className="site-bg-lines">
        <div className="site-bg-grid" />
        <div className="site-bg-spot" />
      </div>
    </div>
  );
}
