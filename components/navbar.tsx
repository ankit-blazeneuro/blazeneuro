"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

/** Responsive top navigation bar built with shadcn/ui components. */
export function Navbar({ className }: { className?: string }) {
  const headerRef = useRef<HTMLElement>(null);
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const updateHeroState = () => {
      if (window.innerWidth >= 640) {
        setInHero(false);
        return;
      }
      const hero = document.getElementById("hero-section");
      const header = headerRef.current;
      if (!hero || !header) {
        setInHero(false);
        return;
      }
      const heroRect = hero.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      setInHero(heroRect.bottom > headerRect.bottom);
    };

    updateHeroState();
    window.addEventListener("scroll", updateHeroState, { passive: true });
    window.addEventListener("resize", updateHeroState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeroState);
      window.removeEventListener("resize", updateHeroState);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-4 z-40 mx-auto mt-4 w-[calc(100%-2rem)] max-w-6xl rounded-full border border-border bg-background/50 px-4 shadow-none backdrop-blur-md transition-colors duration-200 dark:shadow-sm sm:w-[calc(100%-3rem)] sm:px-6",
        inHero && "max-sm:border-white/15 max-sm:bg-black/45 max-sm:text-white",
        className
      )}
    >
      <div className="flex h-14 items-center justify-between">
        <Link
          href="/"
          className={cn(
            "font-heading flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground transition-colors duration-200",
            inHero && "max-sm:text-white"
          )}
        >
          <BrandMark className={inHero ? "max-sm:text-white" : undefined} />
          <span className="tracking-[0.12em] uppercase">BlazeNeuro</span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="#signin"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Sign in
          </Link>
          <Link
            href="#get-started"
            className={cn(buttonVariants({ variant: "default", size: "sm" }))}
          >
            Get Started
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle
            className={
              inHero
                ? "max-sm:text-white max-sm:hover:bg-white/10 max-sm:hover:text-white"
                : undefined
            }
          />
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "border-0 bg-transparent dark:bg-transparent",
                    inHero &&
                      "max-sm:text-white max-sm:hover:bg-white/10 max-sm:hover:text-white"
                  )}
                  aria-label="Open navigation menu"
                />
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="size-5"
                aria-hidden="true"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M4 9h16M4 15h10"
                />
              </svg>
            </SheetTrigger>
            <SheetContent
              side="right"
              className={cn(
                "w-72",
                inHero && "dark border-white/15 bg-neutral-950 text-white"
              )}
            >
              <SheetHeader>
                <SheetTitle className="tracking-[0.12em] uppercase">
                  BlazeNeuro
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-2 px-4">
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="#signin"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "w-full"
                      )}
                    />
                  }
                >
                  Sign in
                </SheetClose>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="#get-started"
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "w-full"
                      )}
                    />
                  }
                >
                  Get Started
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
