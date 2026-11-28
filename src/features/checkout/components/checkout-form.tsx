"use client";

import { useState } from "react";
import { useCart } from "@/context/cart-context";
import type { FormEvent } from "react";
import { toast } from "sonner";

interface CheckoutFormProps {
  onOrderPlaced: (orderNumber: string) => void;
}

export function CheckoutForm({ onOrderPlaced }: CheckoutFormProps) {
  const { clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    const orderNumber = `MS-${Date.now()}`;

    clearCart();
    onOrderPlaced(orderNumber);

    toast.success("Order placed successfully!", {
      description: `Your order number is ${orderNumber}`,
    });
  }

  const inputClassName =
    "mt-2 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors focus:border-brand-primary";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Contact Information */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-bold">Contact Information</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter your contact details.
          </p>
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="example@email.com"
            className={inputClassName}
            minLength={6}
            maxLength={254}
          />
        </div>

        <div>
          <label htmlFor="phone" className="text-sm font-medium">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            minLength={7}
            maxLength={20}
            pattern="[0-9+\-()\s]+"
            autoComplete="tel"
            placeholder="+1 234 567 890"
            className={inputClassName}
            onInput={(event) => {
              event.currentTarget.value = event.currentTarget.value.replace(
                /[^0-9+\-()\s]/g,
                "",
              );
            }}
          />
        </div>
      </section>

      {/* Shipping Information */}
      <section className="space-y-5">
        <div>
          <h2 className="text-lg font-bold">Shipping Address</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Where should we deliver your order?
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="text-sm font-medium">
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              required
              autoComplete="given-name"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="lastName" className="text-sm font-medium">
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              required
              autoComplete="family-name"
              className={inputClassName}
            />
          </div>
        </div>

        <div>
          <label htmlFor="country" className="text-sm font-medium">
            Country
          </label>
          <input
            id="country"
            name="country"
            required
            autoComplete="country-name"
            className={inputClassName}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="city" className="text-sm font-medium">
              City
            </label>
            <input
              id="city"
              name="city"
              required
              autoComplete="address-level2"
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="postalCode" className="text-sm font-medium">
              Postal Code
            </label>
            <input
              id="postalCode"
              name="postalCode"
              required
              autoComplete="postal-code"
              className={inputClassName}
            />
          </div>
        </div>

        <div>
          <label htmlFor="address" className="text-sm font-medium">
            Street Address
          </label>
          <textarea
            id="address"
            name="address"
            required
            rows={3}
            autoComplete="street-address"
            placeholder="House number, street name, apartment..."
            className={`${inputClassName} h-auto resize-y py-3`}
          />
        </div>
      </section>

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center rounded-lg bg-brand-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Place Demo Order
      </button>
    </form>
  );
}
