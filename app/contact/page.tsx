import type { Metadata } from "next";
import { ExternalLink, MapPin, Phone, Clock } from "lucide-react";

import { ComingSoon } from "@/components/coming-soon";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Contact — Beta KL",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
          Contact
        </p>
        <h1 className="mt-2 mb-8 font-heading text-4xl text-foreground sm:text-5xl">
          Find Us
        </h1>

        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground sm:p-8">
          <span className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            {restaurant.address}
          </span>
          <span className="flex items-center gap-3">
            <Phone className="size-4 shrink-0 text-primary" />
            {restaurant.phone}
          </span>
          <span className="flex items-center gap-3">
            <Clock className="size-4 shrink-0 text-primary" />
            {restaurant.hours}
          </span>
          <div className="flex items-center gap-5 pt-2">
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
      </div>

      <ComingSoon
        title="More ways to reach us — coming soon"
        description="We're adding an interactive map and contact form here shortly. For now, use the details above or give us a call."
      />
    </div>
  );
}
