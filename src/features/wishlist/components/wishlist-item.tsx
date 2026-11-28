"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { Product } from "@/types/product";
import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";

interface WishlistItemProps {
  product: Product;
}

export function WishlistItem({ product }: WishlistItemProps) {
  const { removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  function handleAddToCart() {
    addToCart(product, 1);

    toast.success("Added to cart", {
      description: product.title,
    });
  }

  function handleRemove() {
    removeFromWishlist(product.id);

    toast.info("Removed from wishlist", {
      description: product.title,
    });
  }

  return (
    <article className="flex flex-col gap-5 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center">
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square w-full shrink-0 overflow-hidden rounded-lg bg-secondary sm:size-28"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="112px"
          className="object-contain p-2"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-2">
        <p className="text-xs text-muted-foreground">
          {product.brand || product.category}
        </p>

        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold transition-colors hover:text-brand-primary">
            {product.title}
          </h3>
        </Link>

        <p className="font-bold">${discountedPrice.toFixed(2)}</p>

        <p className="text-xs text-muted-foreground">
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </p>
      </div>

      <div className="flex gap-2 sm:flex-col">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>

        <button
          type="button"
          onClick={handleRemove}
          aria-label="Remove from wishlist"
          className="flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm transition-colors hover:bg-accent"
        >
          <Trash2 size={16} />
          <span className="sm:hidden">Remove</span>
        </button>
      </div>
    </article>
  );
}
