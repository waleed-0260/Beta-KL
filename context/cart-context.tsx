"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Dish } from "@/data/menu";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  addItem: (dish: Dish, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (dish, quantity = 1) => {
        const items = get().items;
        const existing = items.find((i) => i.id === dish.id);
        if (existing) {
          set({
            items: items.map((i) =>
              i.id === dish.id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                id: dish.id,
                name: dish.name,
                price: dish.price,
                image: dish.image,
                quantity,
              },
            ],
          });
        }
      },
      removeItem: (id) =>
        set({ items: get().items.filter((i) => i.id !== id) }),
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((i) => i.id !== id) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        });
      },
      clear: () => set({ items: [] }),
    }),
    { name: "beta-kl-cart" }
  )
);

const SERVICE_CHARGE_RATE = 0.1;

export function cartTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const serviceCharge = subtotal * SERVICE_CHARGE_RATE;
  const total = subtotal + serviceCharge;
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  return { subtotal, serviceCharge, total, itemCount };
}
