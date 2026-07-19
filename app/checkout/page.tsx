"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckoutForm } from "@/components/checkout-form";
import { useCart, cartTotals } from "@/context/cart-context";

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const { subtotal, serviceCharge, total } = cartTotals(items);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  if (orderNumber) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-32 text-center sm:px-6">
        <CheckCircle2 className="size-10 text-primary" />
        <h1 className="font-heading text-3xl text-foreground">
          Order Received
        </h1>
        <p className="text-sm text-muted-foreground">
          Order <span className="text-foreground">#{orderNumber}</span> —
          we&apos;ll contact you shortly to confirm.
        </p>
        <Link href="/menu" className={buttonVariants({ variant: "outline" })}>
          Back to Menu
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-32 text-center sm:px-6">
        <h1 className="font-heading text-3xl text-foreground">
          Your order is empty
        </h1>
        <p className="text-sm text-muted-foreground">
          Add a few dishes from the menu before checking out.
        </p>
        <Link href="/menu" className={buttonVariants()}>
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
        Order Online
      </p>
      <h1 className="mt-2 mb-10 font-heading text-4xl text-foreground">
        Checkout
      </h1>

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <CheckoutForm onPlaced={setOrderNumber} />

        <aside className="h-fit lg:sticky lg:top-24">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-heading text-lg text-foreground">
              Order Summary
            </h2>
            <ul className="mt-4 flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-2 text-sm">
                    <span className="text-foreground">
                      {item.name}{" "}
                      <span className="text-muted-foreground">
                        × {item.quantity}
                      </span>
                    </span>
                    <span className="shrink-0 text-primary">
                      RM {(item.price * item.quantity).toFixed(0)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <Separator className="my-4" />
            <div className="flex flex-col gap-1.5 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>RM {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Service charge (10%)</span>
                <span>RM {serviceCharge.toFixed(2)}</span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between font-heading text-base text-foreground">
                <span>Total</span>
                <span>RM {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
