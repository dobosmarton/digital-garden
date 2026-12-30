import type { ReactNode } from "react";

import { HeroAgent } from "@/components/hero-agent/hero-agent";

type HomeHeroProps = {
  title: string;
  subtitle: string;
  // The posts, under the intro.
  children: ReactNode;
};

// The intro and posts with the agent beside them. On phones the agent comes last, so the first
// post is on the first screen.
export function HomeHero({ title, subtitle, children }: HomeHeroProps) {
  return (
    <section data-hero-root className="relative container grid max-w-6xl gap-x-12 gap-y-10 pt-6 lg:grid-cols-12">
      <div className="lg:col-span-7 lg:pt-6">
        <h1 data-detect="headline" className="w-fit font-heading text-4xl font-bold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p data-detect="subtitle" className="mt-4 font-heading text-lg text-muted-foreground sm:mt-5 sm:text-xl">
          {subtitle}
        </p>
      </div>
      <div className="min-w-0 lg:col-span-7">{children}</div>
      <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
        <div className="lg:sticky lg:top-24">
          <HeroAgent />
        </div>
      </div>
    </section>
  );
}
