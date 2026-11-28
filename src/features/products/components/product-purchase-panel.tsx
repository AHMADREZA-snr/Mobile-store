"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import type { Product } from "@/types/product";
import { useCart } from "@/context/cart-context";
import { ProductQuantity } from "./product-quantity";

interface ProductPurchasePanelProps {
  product: Product;
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const { addToCart } = useCart();

  const isOutOfStock = product.stock <= 0;

  function handleAddToCart() {
    if (isOutOfStock) {
      return;
    }

    addToCart(product, quantity);
    setIsAdded(true);

    toast.success("Added to cart", {
      description: `${quantity} × ${product.title}`,
    });
  }

  return (
    <div className="space-y-5">
      <ProductQuantity
        quantity={quantity}
        stock={product.stock}
        onChange={setQuantity}
      />

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ShoppingCart size={18} />

        {isOutOfStock
          ? "Out of Stock"
          : isAdded
            ? "Added to Cart"
            : "Add to Cart"}
      </button>
    </div>
  );
}
