"use client";

import Link from "next/link";
import { MenuIcon } from "lucide-react";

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
  return (
    <header
      className={cn(
        "sticky top-4 z-40 mx-auto mt-4 w-[calc(100%-2rem)] max-w-6xl rounded-full border border-border bg-background/50 px-4 shadow-none backdrop-blur-md dark:shadow-sm sm:w-[calc(100%-3rem)] sm:px-6",
        className
      )}
    >
      <div className="flex h-14 items-center justify-between">
        <Link
          href="/"
          className="font-heading flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
        >
          <BrandMark />
          <span>BlazeNeuro</span>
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
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>BlazeNeuro</SheetTitle>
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
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
