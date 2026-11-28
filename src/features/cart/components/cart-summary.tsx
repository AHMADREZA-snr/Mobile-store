"use client";

import Link from "next/link";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/context/cart-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function CartSummary() {
  const { items, clearCart } = useCart();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const subtotal = items.reduce((total, item) => {
    const discountedPrice =
      item.product.price -
      (item.product.price * item.product.discountPercentage) / 100;

    return total + discountedPrice * item.quantity;
  }, 0);

  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  function handleClearCart() {
    clearCart();
    setIsDialogOpen(false);

    toast.success("Cart cleared", {
      description: "All products have been removed from your cart.",
    });
  }

  return (
    <div className="rounded-2xl border border-border p-6">
      <h2 className="text-lg font-bold">Order Summary</h2>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>

          <span className="font-medium">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>

          <span className="font-medium text-green-600 dark:text-green-400">Free</span>
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Total</span>

            <span className="text-xl font-bold text-brand-primary">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      <Link
        href="/checkout"
        aria-disabled={items.length === 0}
        onClick={(event) => {
          if (items.length === 0) {
            event.preventDefault();
          }
        }}
        className={`mt-6 flex h-12 items-center justify-center rounded-lg px-6 text-sm font-semibold transition-opacity ${
          items.length === 0
            ? "pointer-events-none bg-muted text-muted-foreground"
            : "bg-brand-primary text-primary-foreground hover:opacity-90"
        }`}
      >
        Proceed to Checkout
      </Link>

      {isDialogOpen && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Clear Shopping Cart?</DialogTitle>

              <DialogDescription>
                Are you sure you want to remove all products from your cart?
                This action cannot be undone.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>

              <Button variant="destructive" onClick={handleClearCart}>
                Clear Cart
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <Button
        variant="outline"
        className="mt-3 w-full"
        disabled={items.length === 0}
        onClick={() => setIsDialogOpen(true)}
      >
        <Trash2 className="mr-2 size-4" />
        Clear Cart
      </Button>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Shipping costs are currently free.
      </p>
    </div>
  );
}
