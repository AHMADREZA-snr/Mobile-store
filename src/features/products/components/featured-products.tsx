import { getProductsByCategory } from "@/services/products/product-service";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "./product-card";

export async function FeaturedProducts() {
  const data = await getProductsByCategory("smartphones", 8);

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-brand-primary">
            HANDPICKED FOR YOU
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Featured Products
          </h2>

          <p className="text-sm text-muted-foreground">
            Discover our selection of smartphones.
          </p>
        </div>

        <Link
          href="/products?category=smartphones"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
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
