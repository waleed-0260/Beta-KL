import Link from "next/link";
import Image from "next/image";
import { Star, MapPin, Clock, Quote } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DishCard } from "@/components/dish-card";
import { restaurant } from "@/data/restaurant";
import { featuredDishes } from "@/data/menu";

const reviews = [
  {
    quote:
      "Every course felt like a small story — familiar Malaysian flavours reimagined with real precision and creativity on the plate.",
    author: "Tasting Menu Guest",
  },
  {
    quote:
      "The cocktail pairings were the highlight — each drink was built to echo the dish it sat beside, not just complement it.",
    author: "Bar Guest",
  },
  {
    quote:
      "Intimate, low-lit, reservation-only — it never feels rushed. You notice the room is designed for the meal to be the whole evening.",
    author: "Dinner Guest",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format"
            alt="Beta KL dark dining room ambiance"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-20 sm:px-6">
          <Badge className="w-fit border-primary/40 bg-primary/10 text-primary tracking-[0.2em] uppercase">
            1 Michelin Star
          </Badge>
          <h1 className="font-heading text-5xl leading-[1.05] text-foreground sm:text-7xl">
            Beta KL
          </h1>
          <p className="max-w-md text-sm tracking-[0.15em] text-muted-foreground uppercase">
            Modern Malaysian · A Tapestry of Flavours
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/menu" className={buttonVariants({ size: "lg" })}>
              Order Online
            </Link>
            <Link
              href="/reserve"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Accolade strip */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-6 text-sm text-muted-foreground sm:px-6">
          <span className="flex items-center gap-1.5">
            <Star className="size-4 fill-primary text-primary" />
            <span className="text-foreground">{restaurant.rating}</span>
            <span>({restaurant.reviewCount} reviews)</span>
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span>{restaurant.pricePerPerson} per person</span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span>Part of The KARLS Group</span>
        </div>
      </section>

      {/* Menu teaser */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
              From the Menu
            </p>
            <h2 className="mt-2 font-heading text-3xl text-foreground">
              A Few Favourites
            </h2>
          </div>
          <Link
            href="/menu"
            className="text-sm text-primary underline-offset-4 hover:underline"
          >
            View Full Menu →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.slice(0, 4).map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
            What Guests Say
          </p>
          <h2 className="mt-2 mb-10 font-heading text-3xl text-foreground">
            The Experience
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.author}
                className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6"
              >
                <Quote className="size-5 text-primary" />
                <p className="text-sm leading-relaxed text-foreground/90">
                  {review.quote}
                </p>
                <span className="mt-auto text-xs tracking-wide text-muted-foreground uppercase">
                  {review.author}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location / hours */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-sm text-foreground">{restaurant.address}</p>
              <p className="text-sm text-muted-foreground">
                {restaurant.phone}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="size-5 shrink-0 text-primary" />
            <p className="text-sm text-foreground">{restaurant.hours}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
