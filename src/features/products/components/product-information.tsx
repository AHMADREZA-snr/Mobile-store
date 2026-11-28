"use client";
import type { Product } from "@/types/product";
import { Star, Package, Tag, Heart } from "lucide-react";
import { useWishlist } from "@/context/wishlist-context";
import { useRecentlyViewed } from "@/context/recently-viewed-context";
import { useEffect } from "react";

interface ProductInformationProps {
  product: Product;
}

export function ProductInformation({ product }: ProductInformationProps) {
  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  const isInStock = product.stock > 0;

  const { toggleWishlist, isWishlisted } = useWishlist();

  const isFavorite = isWishlisted(product.id);

  function handleWishlistClick() {
    toggleWishlist(product);
  }

  const { addToRecentlyViewed } = useRecentlyViewed();

  useEffect(() => {
    addToRecentlyViewed(product);
  }, [product, addToRecentlyViewed]);

  return (
    <div className="space-y-6">
      {/* Category and Brand */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-muted-foreground">
          {product.category}
        </span>

        {product.brand && (
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            {product.brand}
          </span>
        )}
      </div>

      {/* Product Title */}
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {product.title}
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-0.5"
            aria-label={`Rating: ${product.rating} out of 5`}
          >
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                size={17}
                className={
                  index < Math.round(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-muted-foreground"
                }
              />
            ))}
          </div>

          <span className="text-sm font-semibold">
            {product.rating.toFixed(1)}
          </span>

          <span className="text-sm text-muted-foreground">out of 5</span>
        </div>
      </div>

      {/* Price */}
      <div className="space-y-2 border-y border-border py-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl font-bold tracking-tight text-brand-primary">
            {formatPrice(discountedPrice)}
          </span>

          {product.discountPercentage > 0 && (
            <span className="rounded-md bg-red-100 px-2.5 py-1 text-sm font-semibold text-red-600 dark:bg-red-950 dark:text-red-400">
              -{product.discountPercentage.toFixed(1)}%
            </span>
          )}
        </div>

        {product.discountPercentage > 0 && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Original price:</span>

            <span className="text-muted-foreground line-through">
              {formatPrice(product.price)}
            </span>
          </div>
        )}

        {product.discountPercentage > 0 && (
          <p className="text-sm font-medium text-green-600">
            You save {formatPrice(product.price - discountedPrice)}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <h2 className="text-base font-semibold">Product Description</h2>

        <p className="text-sm leading-7 text-muted-foreground">
          {product.description}
        </p>
      </div>

      {/* Availability */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
          <Package size={20} />
        </div>

        <div className="flex-1 space-y-1">
          <p className="text-sm font-semibold">Availability</p>

          <p
            className={`text-sm font-medium ${
              isInStock ? "text-green-600" : "text-red-600"
            }`}
          >
            {isInStock ? `${product.stock} units available` : "Out of stock"}
          </p>
        </div>

        <Tag size={18} className="text-muted-foreground" />
      </div>

      <button
        type="button"
        onClick={handleWishlistClick}
        aria-pressed={isFavorite}
        className={`flex h-12 w-full items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-colors ${
          isFavorite
            ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-900 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900"
            : "border-border bg-background text-foreground hover:bg-accent"
        }`}
      >
        <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />

        {isFavorite ? "Remove from Wishlist" : "Add to Wishlist"}
      </button>
    </div>
  );
}
