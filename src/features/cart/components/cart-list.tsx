"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/context/cart-context";
import { CartItem } from "./cart-item";
import Link from "next/link";

export function CartList() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
          <ShoppingBag
            size={28}
            className="text-muted-foreground"
          />
        </div>

        <h2 className="text-lg font-semibold">
          Your cart is empty
        </h2>

        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          You haven&apos;t added any products to your cart yet.
        </p>

        <Link
          href="/products"
          className="mt-6 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border">
      {items.map((item) => (
        <CartItem key={item.product.id} item={item} />
      ))}
    </div>
  );
}