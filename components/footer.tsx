import Link from "next/link";
import { ExternalLink, MapPin, Phone, Clock } from "lucide-react";

import { restaurant } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <span className="font-heading text-lg tracking-[0.15em] text-primary">
            BETA KL
          </span>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {restaurant.cuisine} · {restaurant.accolade}
          </p>
          <div className="mt-5 flex items-center gap-4">
            <a
              href={restaurant.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              Instagram <ExternalLink className="size-3" />
            </a>
            <a
              href={restaurant.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              Facebook <ExternalLink className="size-3" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <p className="text-xs font-medium tracking-[0.2em] text-foreground/60 uppercase">
            Visit
          </p>
          <span className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            {restaurant.address}
          </span>
          <span className="flex items-center gap-2">
            <Phone className="size-4 shrink-0" />
            {restaurant.phone}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="size-4 shrink-0" />
            {restaurant.hours}
          </span>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <p className="text-xs font-medium tracking-[0.2em] text-foreground/60 uppercase">
            Explore
          </p>
          <Link href="/menu" className="transition-colors hover:text-primary">
            Order Online
          </Link>
          <Link href="/reserve" className="transition-colors hover:text-primary">
            Reserve a Table
          </Link>
          <Link href="/contact" className="transition-colors hover:text-primary">
            Contact
          </Link>
        </div>
      </div>

      <div className="border-t border-border px-4 py-5 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
      </div>
    </footer>
  );
}
