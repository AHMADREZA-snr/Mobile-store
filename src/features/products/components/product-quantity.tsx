"use client";

interface ProductQuantityProps {
  quantity: number;
  stock: number;
  onChange: (nextQuantity: number) => void;
}

import { Minus, Plus } from "lucide-react";

export function ProductQuantity({
  quantity,
  stock,
  onChange,
}: ProductQuantityProps) {
  const isOutOfStock = stock <= 0;

  function decreaseQuantity() {
    onChange(Math.max(1, quantity - 1));
  }

  function increaseQuantity() {
    onChange(Math.min(stock, quantity + 1));
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold">Quantity</p>

      <div className="flex items-center gap-3">
        <div className="flex h-11 items-center overflow-hidden rounded-lg border border-border">
          <button
            type="button"
            onClick={decreaseQuantity}
            disabled={isOutOfStock || quantity <= 1}
            aria-label="Decrease quantity"
            className="flex h-full w-11 items-center justify-center transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={16} />
          </button>

          <span
            aria-live="polite"
            className="flex h-full min-w-12 items-center justify-center border-x border-border px-3 text-sm font-semibold"
          >
            {quantity}
          </span>

          <button
            type="button"
            onClick={increaseQuantity}
            disabled={isOutOfStock || quantity >= stock}
            aria-label="Increase quantity"
            className="flex h-full w-11 items-center justify-center transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          {isOutOfStock
            ? "Currently unavailable"
            : `${stock} available`}
        </p>
      </div>
    </div>
  );
}