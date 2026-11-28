"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { Product } from "@/types/product";
import { useCart } from "@/context/cart-context";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ProductQuickViewProps {
  product: Product;
}

export function ProductQuickView({ product }: ProductQuickViewProps) {
  const [open, setOpen] = useState(false);
  const { addToCart } = useCart();

  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  function handleAddToCart() {
    if (product.stock <= 0) return;

    addToCart(product, 1);
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-sm font-medium text-brand-primary transition-colors hover:text-brand-accent"
      >
        Quick View
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{product.title}</DialogTitle>

            <DialogDescription>Quick product overview</DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
              <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain p-4"
              />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">{product.brand}</p>

                <h3 className="mt-1 text-lg font-semibold">{product.title}</h3>
              </div>

              <p className="text-sm text-muted-foreground">
                {product.category}
              </p>

              <p className="text-sm">⭐ {product.rating} / 5</p>

              <div className="space-y-1">
                <p className="text-xl font-bold text-brand-primary">
                  ${discountedPrice.toFixed(2)}
                </p>

                {product.discountPercentage > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground line-through">
                      ${product.price.toFixed(2)}
                    </span>

                    <span className="font-medium text-green-600">
                      {product.discountPercentage}% OFF
                    </span>
                  </div>
                )}
              </div>

              <p className="text-sm leading-6 text-muted-foreground">
                {product.description}
              </p>

              <p className="text-sm">
                Availability:{" "}
                <span
                  className={
                    product.stock > 0
                      ? "font-medium text-green-600"
                      : "font-medium text-red-500"
                  }
                >
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </span>
              </p>
            </div>
          </div>

          <DialogFooter className="sm:justify-between">
            <Link
              href={`/products/${product.id}`}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            >
              View Details
            </Link>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="rounded-lg bg-brand-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add to Cart
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
