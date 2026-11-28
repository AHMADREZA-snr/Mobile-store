"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

import { useWishlist } from "@/context/wishlist-context";
import { WishlistItem } from "./wishlist-item";

export function WishlistList() {
  const { items, wishlistCount } = useWishlist();

  if (wishlistCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
          <Heart size={28} className="text-muted-foreground" />
        </div>

        <h2 className="text-lg font-semibold">
          Your wishlist is empty
        </h2>

        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Save your favorite products here to find them easily later.
        </p>

        <Link
          href="/products"
          className="mt-6 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {wishlistCount} {wishlistCount === 1 ? "product" : "products"} saved
      </p>

      <div className="space-y-4">
        {items.map((product) => (
          <WishlistItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}