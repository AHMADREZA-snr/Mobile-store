"use client";

import { Product } from "@/types/product";
import { ProductQuickView } from "./product-quick-view";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useCompare } from "@/context/compare-context";
import { Heart, ShoppingCart, Star, ArrowLeftRight } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  const { addToCart } = useCart();

  function handleAddToCart() {
    addToCart(product, 1);
    toast.success("Added to cart", {
      description: product.title,
    });
  }

  const { toggleWishlist, isWishlisted } = useWishlist();

  const isFavorite = isWishlisted(product.id);

  function handleWishlistClick() {
    toggleWishlist(product);

    if (isFavorite) {
      toast.info("Removed from wishlist", {
        description: product.title,
      });
    } else {
      toast.success("Added to wishlist", {
        description: product.title,
      });
    }
  }

  const { addToCompare, removeFromCompare, isInCompare, compareCount } =
    useCompare();

  const isCompared = isInCompare(product.id);

  function handleCompare() {
    if (isCompared) {
      removeFromCompare(product.id);

      toast.info("Removed from comparison", {
        description: product.title,
      });
    } else if (compareCount >= 4) {
      toast.warning("Comparison limit reached", {
        description: "You can compare up to 4 products.",
      });
    } else {
      addToCompare(product);

      toast.success("Added to comparison", {
        description: product.title,
      });
    }
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      {/* product image */}
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-square overflow-hidden bg-secondary"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />

        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 rounded-md bg-destructive px-2 py-1 text-xs font-semibold text-white">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </Link>

      {/* Product Information */}
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs text-muted-foreground">
            {product.brand || product.category}
          </span>

          <button
            type="button"
            aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={isFavorite}
            onClick={handleWishlistClick}
            className={`shrink-0 rounded-full p-2 transition-colors hover:bg-accent ${
              isFavorite
                ? "text-red-500"
                : "text-muted-foreground hover:text-brand-primary"
            }`}
          >
            <Heart
              className="size-4"
              fill={isFavorite ? "currentColor" : "none"}
            />
          </button>

          <button
            type="button"
            onClick={handleCompare}
            disabled={!isCompared && compareCount >= 4}
            aria-label={isCompared ? "Remove from compare" : "Add to compare"}
            title={
              compareCount >= 4 && !isCompared
                ? "You can compare up to 4 products"
                : isCompared
                  ? "Remove from compare"
                  : "Add to compare"
            }
            className={`rounded-full p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              isCompared
                ? "bg-brand-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <ArrowLeftRight size={18} />
          </button>
        </div>

        <Link href={`/products/${product.id}`} className="block">
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-foreground transition-colors group-hover:text-brand-primary">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <Star className="size-4 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">
              {product.rating.toFixed(1)}
            </span>
          </div>

          {product.stock <= 0 ? (
            <span className="text-xs font-medium text-destructive">
              Out of Stock
            </span>
          ) : product.stock <= 5 ? (
            <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
              Only {product.stock} left
            </span>
          ) : (
            <span className="text-xs font-medium text-green-600 dark:text-green-400">
              In Stock
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-bold text-foreground">
            ${discountedPrice.toFixed(2)}
          </p>

          {product.discountPercentage > 0 && (
            <>
              <p className="text-xs text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </p>

              <span className="text-xs font-semibold text-destructive">
                Save {Math.round(product.discountPercentage)}%
              </span>
            </>
          )}
        </div>

        {/* ProductQuickView */}
        <ProductQuickView product={product} />

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-3 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingCart className="size-4" />
          {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </article>
  );
}
