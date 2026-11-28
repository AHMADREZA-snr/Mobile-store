"use client";

import Image from "next/image";

import { useCart } from "@/context/cart-context";

export function CheckoutSummary() {
  const { items } = useCart();

  const subtotal = items.reduce((total, item) => {
    const discountedPrice =
      item.product.price -
      (item.product.price * item.product.discountPercentage) / 100;

    return total + discountedPrice * item.quantity;
  }, 0);

  const shipping = 0;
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

      <div className="mt-6 space-y-5">
        {items.map((item) => {
          const discountedPrice =
            item.product.price -
            (item.product.price * item.product.discountPercentage) / 100;

          return (
            <div
              key={item.product.id}
              className="flex items-center gap-4"
            >
              <div className="relative flex size-16 shrink-0 items-center justify-center rounded-lg bg-muted p-2">
                <Image
                  src={item.product.thumbnail}
                  alt={item.product.title}
                  fill
                  sizes="64px"
                  className="object-contain p-2"
                />

                <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-primary-foreground">
                  {item.quantity}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {item.product.title}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {formatPrice(discountedPrice)} each
                </p>
              </div>

              <p className="shrink-0 text-sm font-semibold">
                {formatPrice(discountedPrice * item.quantity)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 space-y-4 border-t border-border pt-5">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Subtotal
          </span>

          <span className="font-medium">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Shipping
          </span>

          <span className="font-medium text-green-600">
            Free
          </span>
        </div>

        <div className="flex justify-between border-t border-border pt-4">
          <span className="font-semibold">
            Total
          </span>

          <span className="text-xl font-bold text-brand-primary">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    </div>
  );
}