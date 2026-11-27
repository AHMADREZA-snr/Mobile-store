
"use client";

import { useRecentlyViewed } from "@/context/recently-viewed-context";
import { ProductCard } from "@/features/products/components/product-card";

export function RecentlyViewedProducts() {
  const { items, clearRecentlyViewed } = useRecentlyViewed();

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="container mx-auto space-y-6 px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">
            Recently Viewed
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Products you have viewed recently
          </p>
        </div>

        <button
          type="button"
          onClick={clearRecentlyViewed}
          className="text-sm font-medium text-red-500 transition-colors hover:text-red-600"
        >
          Clear History
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
