import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { MapPin } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ComingSoon({
  title = "This page is coming soon",
  description = "We're putting the finishing touches on this part of the site. In the meantime, explore our menu or reserve a table.",
  icon: Icon = MapPin,
}: {
  title?: string;
  description?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="relative flex min-h-[60vh] items-center justify-center overflow-hidden px-4 py-24">
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.08]"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1600&q=80&auto=format)",
        }}
      />
      <div className="flex max-w-md flex-col items-center gap-5 text-center">
        <span className="flex size-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <h1 className="font-heading text-2xl text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline" }), "mt-2")}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
