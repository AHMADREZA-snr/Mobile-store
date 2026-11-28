"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { CartItem as CartItemType } from "@/types/cart";
import { useCart } from "@/context/cart-context";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const { product, quantity } = item;

  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  function handleQuantityChange(newQuantity: number) {
    updateQuantity(product.id, newQuantity);

    if (newQuantity > quantity) {
      toast.success("Quantity increased", {
        description: `${product.title} · ${newQuantity} items`,
      });
    } else {
      toast.info("Quantity decreased", {
        description: `${product.title} · ${newQuantity} items`,
      });
    }
  }

  function handleRemove() {
    removeFromCart(product.id);

    toast.info("Removed from cart", {
      description: product.title,
    });
  }

  return (
    <div className="flex flex-col gap-5 border-b border-border py-6 sm:flex-row">
      {/* Product Image */}
      <Link
        href={`/products/${product.id}`}
        className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-muted p-3"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={112}
          height={112}
          className="h-full w-full object-contain"
        />
      </Link>

      {/* Product Information */}
      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <Link
              href={`/products/${product.id}`}
              className="font-semibold transition-colors hover:text-brand-primary"
            >
              {product.title}
            </Link>

            <p className="text-sm capitalize text-muted-foreground">
              {product.category}
            </p>
          </div>

          <p className="font-bold text-brand-primary">
            {formatPrice(discountedPrice)}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Quantity Controls */}
          <div className="flex h-9 items-center overflow-hidden rounded-lg border border-border">
            <button
              type="button"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-full w-9 items-center justify-center transition-colors hover:bg-muted disabled:opacity-40"
            >
              <Minus size={14} />
            </button>

            <span className="flex h-full min-w-10 items-center justify-center border-x border-border px-2 text-sm font-medium">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= product.stock}
              aria-label="Increase quantity"
              className="flex h-full w-9 items-center justify-center transition-colors hover:bg-muted disabled:opacity-40"
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Subtotal */}
          <p className="text-sm font-semibold">
            Subtotal: {formatPrice(discountedPrice * quantity)}
          </p>

          {/* Remove Button */}
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${product.title} from cart`}
            className="flex items-center gap-2 text-sm text-red-500 transition-colors hover:text-red-600"
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
