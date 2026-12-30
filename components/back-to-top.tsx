"use client";

import { ArrowUp } from "lucide-react";

import { useScrolledPast } from "@/lib/scroll";
import { useScrollChromeVisible } from "@/lib/scroll-chrome";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const SHOW_AFTER = 1550;

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

export const BackTopButton = () => {
  const farDown = useScrolledPast(SHOW_AFTER);
  const chromeVisible = useScrollChromeVisible();

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Scroll To Top"
      type="button"
      onClick={scrollToTop}
      className={cn(
        farDown ? "flex" : "hidden",
        // Phones: leaves together with the bottom bar, so nothing covers the text while reading.
        !chromeVisible && "max-sm:hidden",
        "fixed right-6 bottom-24 z-50 rounded-full border-foreground/10 bg-card text-muted-foreground shadow-sm hover:bg-card hover:text-accent-foreground sm:right-8 sm:bottom-8"
      )}
    >
      <ArrowUp />
    </Button>
  );
};
