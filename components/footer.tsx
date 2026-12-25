import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { cn } from "@/lib/utils";

const FOOTER_LINKS = [
  { label: "Learn More", href: "#learn-more" },
  { label: "Get Started", href: "#get-started" },
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
] as const;

/** Minimal monochrome footer matching the light/dark theme tokens. */
export function Footer({ className }: { className?: string }) {
  return (
    <footer
      className={cn(
        "w-full border-t border-border px-4 py-6 sm:px-6",
        className
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link
            href="/"
            className="font-heading flex items-center gap-1.5 text-sm font-semibold tracking-tight text-foreground"
          >
            <BrandMark className="size-4" />
            <span>BlazeNeuro</span>
          </Link>
          <span aria-hidden="true">·</span>
          <span>© 2026 BlazeNeuro. All rights reserved.</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
