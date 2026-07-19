"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import type { Dish } from "@/data/menu";
import { cn } from "@/lib/utils";

export function DishCard({ dish, className }: { dish: Dish; className?: string }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCart((s) => s.addItem);

  const handleAdd = () => {
    addItem(dish, quantity);
    toast.success("Added to your order", { description: dish.name });
    setQuantity(1);
  };

  return (
    <Card className={cn("gap-0 py-0", className)}>
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover/card:scale-105"
        />
        {dish.tags && dish.tags.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {dish.tags.map((tag) => (
              <Badge
                key={tag}
                className="border-none bg-background/80 text-[0.65rem] tracking-wide text-foreground backdrop-blur"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <CardContent className="flex flex-1 flex-col gap-3 px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-base leading-snug text-foreground">
            {dish.name}
          </h3>
          <span className="shrink-0 font-heading text-base text-primary">
            RM {dish.price}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {dish.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 rounded-full border border-border px-1 py-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-4 text-center text-sm tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <Button onClick={handleAdd} className="flex-1">
            Add to Order
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
