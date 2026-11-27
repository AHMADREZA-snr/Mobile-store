"use client";

import Link from "next/link";

import { useCart } from "@/context/cart-context";

export function CartSummary() {
  const { items } = useCart();

  const subtotal = items.reduce((total, item) => {
    const discountedPrice =
      item.product.price -
      (item.product.price * item.product.discountPercentage) / 100;

    return total + discountedPrice * item.quantity;
  }, 0);

  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  return (
    <div className="rounded-2xl border border-border p-6">
      <h2 className="text-lg font-bold">
        Order Summary
      </h2>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Subtotal
          </span>

          <span className="font-medium">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Shipping
          </span>

          <span className="font-medium text-green-600">
            Free
          </span>
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold">
              Total
            </span>

            <span className="text-xl font-bold text-brand-primary">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      <Link
        href="/checkout"
        aria-disabled={items.length === 0}
        onClick={(event) => {
          if (items.length === 0) {
            event.preventDefault();
          }
        }}
        className={`mt-6 flex h-12 items-center justify-center rounded-lg px-6 text-sm font-semibold text-white transition-opacity ${
          items.length === 0
            ? "pointer-events-none bg-muted text-muted-foreground"
            : "bg-brand-primary hover:opacity-90"
        }`}
      >
        Proceed to Checkout
      </Link>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Shipping costs are currently free.
      </p>
    </div>
  );
}