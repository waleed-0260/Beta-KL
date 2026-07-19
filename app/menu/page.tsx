import type { Metadata } from "next";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DishCard } from "@/components/dish-card";
import { MobileOrderBar } from "@/components/mobile-order-bar";
import { categories, menu } from "@/data/menu";

export const metadata: Metadata = {
  title: "The Menu — Beta KL",
};

export default function MenuPage() {
  return (
    <div className="flex flex-col">
      <div className="mx-auto w-full max-w-6xl px-4 pt-16 pb-8 sm:px-6">
        <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
          Order Online
        </p>
        <h1 className="mt-2 font-heading text-4xl text-foreground sm:text-5xl">
          The Menu
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Modern Malaysian tasting courses by Beta KL.
        </p>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
        <Tabs defaultValue={categories[0]}>
          <TabsList className="mb-8 h-auto flex-wrap gap-1 bg-transparent p-0">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="rounded-full border border-border px-4 py-1.5 text-xs tracking-[0.1em] uppercase data-active:border-primary data-active:bg-primary/10 data-active:text-primary"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {menu
                  .filter((dish) => dish.category === category)
                  .map((dish) => (
                    <DishCard key={dish.id} dish={dish} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <MobileOrderBar />
    </div>
  );
}
