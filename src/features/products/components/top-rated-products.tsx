import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getTopRatedProducts  } from "@/services/products/product-service";
import { ProductCard } from "./product-card";

export async function TopRatedProducts() {
  const data = await getTopRatedProducts (8);

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-brand-primary">
            CUSTOMER FAVORITES
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Top Rated Products
          </h2>

          <p className="text-sm text-muted-foreground">
            Explore products with the highest customer ratings.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent"
        >
          View All
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
