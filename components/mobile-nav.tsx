"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MobileLinkProps } from "@/types";
import { Menu } from "lucide-react";

import siteMetadata from "@/lib/metadata";
import { navigationLinks } from "@/lib/navigation-links";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ModeToggleRow } from "@/components/mode-toggle";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="size-10 px-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="pr-0">
        <MobileLink href="/" onOpenChange={setOpen} aria-label="Go to Home">
          <span className="font-bold">{siteMetadata.title.default}</span>
        </MobileLink>
        <ScrollArea className="my-2 max-h-96 overflow-y-auto">
          <div className="flex flex-col">
            {navigationLinks?.map((item) =>
              item.content ? (
                <div className="order-1 flex flex-col" key={item.title.trim()}>
                  <p className="flex min-h-11 items-center font-bold">{item.title}</p>
                  {item.content.map((subItem) => (
                    <MobileLink key={subItem.href} href={subItem.href} onOpenChange={setOpen}>
                      {subItem.title}
                    </MobileLink>
                  ))}
                </div>
              ) : (
                <MobileLink key={item.href} href={item.href as string} onOpenChange={setOpen}>
                  {item.title}
                </MobileLink>
              )
            )}
          </div>
        </ScrollArea>
        <div className="pr-6 pb-4">
          <ModeToggleRow />
        </div>
      </SheetContent>
    </Sheet>
  );
}

// Rows tall enough to tap comfortably (44px).
const linkClass = "flex min-h-11 items-center";

function MobileLink({ href, onOpenChange, className, children, ...props }: MobileLinkProps) {
  const pathname = usePathname();
  if (href.toString().startsWith("http")) {
    return (
      <a
        href={href.toString()}
        onClick={() => {
          onOpenChange?.(false);
        }}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(linkClass, className)}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      onClick={() => {
        onOpenChange?.(false);
      }}
      className={cn(
        linkClass,
        className,
        href.toString() !== "/" &&
          pathname.substring(2).startsWith(href.toString().substring(2)) &&
          "font-semibold text-accent-foreground"
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
