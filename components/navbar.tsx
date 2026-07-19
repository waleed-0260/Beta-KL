"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { CartSheet } from "@/components/cart-sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-heading text-lg font-medium tracking-[0.15em] text-primary"
        >
          BETA KL
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm tracking-wide text-foreground/70 transition-colors hover:text-foreground",
                  active && "text-foreground after:absolute after:inset-x-0 after:-bottom-[21px] after:h-px after:bg-primary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/reserve"
            className={cn(buttonVariants(), "hidden sm:inline-flex")}
          >
            Reserve Now
          </Link>
          <Link
            href="/reserve"
            className={cn(buttonVariants({ size: "icon" }), "sm:hidden")}
            aria-label="Reserve a table"
          >
            <span className="text-xs">R</span>
          </Link>
          <CartSheet />
        </div>
      </div>

      <nav className="flex items-center gap-6 overflow-x-auto border-t border-border px-4 py-2 md:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "whitespace-nowrap text-sm text-foreground/70 transition-colors hover:text-foreground",
              pathname === link.href && "text-primary"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
