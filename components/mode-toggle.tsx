"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

const buttonClass =
  "group flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-foreground/10 bg-card text-muted-foreground transition-colors hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden";

const labelFor = (theme: Theme) => `Switch to ${theme} theme`;

const noopSubscribe = () => () => {};

// false during SSR and hydration, true on the client.
const useMounted = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

// The theme a click switches to, or null until the client knows which one is on screen.
function useNextTheme() {
  const mounted = useMounted();
  // `theme` can be "system"; the resolved one is what is on screen.
  const { setTheme, resolvedTheme } = useTheme();
  const opposite: Theme = resolvedTheme === "dark" ? "light" : "dark";

  return { nextTheme: mounted ? opposite : null, switchTheme: () => setTheme(opposite) };
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "light" ? (
    <Sun aria-hidden className="h-4 w-4 duration-300 group-hover:rotate-180" />
  ) : (
    <Moon aria-hidden className="h-4 w-4 duration-300 group-hover:rotate-360" />
  );
}

// The square icon button in the header.
export function ModeToggle({ className }: { className?: string }) {
  const { nextTheme, switchTheme } = useNextTheme();
  if (!nextTheme) return null;

  return (
    <button type="button" onClick={switchTheme} className={cn(buttonClass, className)}>
      <ThemeIcon theme={nextTheme} />
      <span className="sr-only">{labelFor(nextTheme)}</span>
    </button>
  );
}

// The full-width button with a visible label in the phone menu.
export function ModeToggleRow() {
  const { nextTheme, switchTheme } = useNextTheme();
  if (!nextTheme) return null;

  return (
    <button
      type="button"
      onClick={switchTheme}
      className={cn(buttonClass, "h-11 w-full gap-2 text-sm font-medium text-foreground")}
    >
      <ThemeIcon theme={nextTheme} />
      {labelFor(nextTheme)}
    </button>
  );
}
