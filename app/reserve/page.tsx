import type { Metadata } from "next";
import { Phone, Clock, Info } from "lucide-react";

import { ReservationForm } from "@/components/reservation-form";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Reserve a Table — Beta KL",
};

export default function ReservePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
        Reservations
      </p>
      <h1 className="mt-2 font-heading text-4xl text-foreground sm:text-5xl">
        Reserve a Table
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
        Beta KL is a reservation-only dining room. Tell us a little about
        your visit and our team will confirm shortly.
      </p>

      <div className="mt-10 rounded-xl border border-border bg-card p-6 sm:p-8">
        <ReservationForm />
      </div>

      <div className="mt-8 flex flex-col gap-3 rounded-xl border border-border bg-secondary/40 p-6 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <Clock className="size-4 shrink-0 text-primary" />
          {restaurant.hours}
        </span>
        <span className="flex items-center gap-2">
          <Phone className="size-4 shrink-0 text-primary" />
          {restaurant.phone}
        </span>
        <span className="flex items-start gap-2">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" />
          Reservations are required — walk-ins cannot be guaranteed a table.
        </span>
      </div>
    </div>
  );
}
