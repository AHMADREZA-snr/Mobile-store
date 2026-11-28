"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { useCart } from "@/context/cart-context";
import { CheckoutForm } from "./checkout-form";
import { CheckoutSummary } from "./checkout-summary";
import { OrderConfirmation } from "./order-confirmation";

export function CheckoutContent() {
  const { items } = useCart();
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  if (orderNumber) {
    return <OrderConfirmation orderNumber={orderNumber} />;
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
          <ShoppingBag size={28} className="text-muted-foreground" />
        </div>

        <h2 className="text-lg font-semibold">Your cart is empty</h2>

        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Add some products to your cart before proceeding to checkout.
        </p>

        <Link
          href="/products"
          className="mt-6 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_400px]">
      <section className="rounded-2xl border border-border p-6 sm:p-8">
        <CheckoutForm onOrderPlaced={setOrderNumber} />
      </section>

      <aside className="lg:sticky lg:top-24">
        <CheckoutSummary />
      </aside>
    </div>
  );
}
