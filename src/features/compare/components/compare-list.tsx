
"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { toast } from "sonner";

import { useCompare } from "@/context/compare-context";

export function CompareList() {
  const { items, removeFromCompare, clearCompare } = useCompare();

  function handleRemove(productId: number, productTitle: string) {
    removeFromCompare(productId);

    toast.info("Removed from comparison", {
      description: productTitle,
    });
  }

  function handleClearAll() {
    clearCompare();

    toast.success("Comparison cleared", {
      description: "All products have been removed.",
    });
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-border p-10 text-center">
        <h2 className="text-xl font-semibold">No products to compare</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Add products to compare their specifications.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex rounded-lg bg-brand-primary px-5 py-3 text-sm font-medium text-primary-foreground"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  const getDiscountedPrice = (price: number, discount: number) =>
    price - (price * discount) / 100;

  const specifications = [
    {
      label: "Brand",
      getValue: (index: number) => items[index].brand,
    },
    {
      label: "Category",
      getValue: (index: number) => items[index].category,
    },
    {
      label: "Price",
      getValue: (index: number) => formatPrice(items[index].price),
    },
    {
      label: "Discount",
      getValue: (index: number) => `${items[index].discountPercentage}%`,
    },
    {
      label: "Final Price",
      getValue: (index: number) =>
        formatPrice(
          getDiscountedPrice(
            items[index].price,
            items[index].discountPercentage,
          ),
        ),
    },
    {
      label: "Rating",
      getValue: (index: number) => `${items[index].rating} / 5`,
    },
    {
      label: "Stock",
      getValue: (index: number) => items[index].stock,
    },
    {
      label: "Description",
      getValue: (index: number) => items[index].description,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Compare Products</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Comparing {items.length} of 4 products
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearAll}
          className="text-sm font-medium text-red-500 hover:text-red-600"
        >
          Clear All
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-175 border-collapse text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="w-36 bg-muted/50 p-4 text-left font-semibold">
                Specifications
              </th>

              {items.map((product) => (
                <th key={product.id} className="min-w-52 p-4 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="relative h-32 w-32">
                      <Image
                        src={product.thumbnail}
                        alt={product.title}
                        fill
                        sizes="128px"
                        className="object-contain"
                      />
                    </div>

                    <span className="font-semibold">{product.title}</span>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemove(product.id, product.title)
                      }
                      className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-600"
                    >
                      <X size={14} />
                      Remove
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {specifications.map((specification) => (
              <tr
                key={specification.label}
                className="border-b border-border last:border-0"
              >
                <th className="bg-muted/50 p-4 text-left font-medium">
                  {specification.label}
                </th>

                {items.map((product, index) => (
                  <td key={product.id} className="p-4 text-center">
                    {specification.getValue(index)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
