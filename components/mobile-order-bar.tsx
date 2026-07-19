"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { useCart, cartTotals } from "@/context/cart-context";
import { cn } from "@/lib/utils";

export function MobileOrderBar() {
  const items = useCart((s) => s.items);
  const { itemCount, total } = cartTotals(items);

  if (itemCount === 0) return null;

  return (
    <div className="sticky bottom-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <Link href="/checkout" className={cn(buttonVariants(), "w-full")}>
        View Order ({itemCount} {itemCount === 1 ? "item" : "items"} · RM{" "}
        {total.toFixed(0)})
      </Link>
    </div>
  );
}
