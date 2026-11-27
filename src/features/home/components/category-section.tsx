import Link from "next/link";
import { ArrowRight, Headphones, Smartphone } from "lucide-react";

import { storeCategories } from "@/config/categories";

const categoryIcons = {
  smartphones: Smartphone,
  "mobile-accessories": Headphones,
} as const;

export function CategorySection() {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-brand-primary">
          BROWSE COLLECTIONS
        </p>

        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Shop by Category
        </h2>

        <p className="text-sm text-muted-foreground">
          Find exactly what you need.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {storeCategories.map((category) => {
          const Icon = categoryIcons[category.slug];

          return (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-6 transition-all hover:border-brand-primary hover:shadow-md"
            >
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">
                  {category.name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {category.description}
                </p>

                <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-primary">
                  Explore
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>

              <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-accent text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                <Icon className="size-8" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
