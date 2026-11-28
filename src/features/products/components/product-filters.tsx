"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { storeCategories } from "@/config/categories";

interface ProductFiltersProps {
  brands: string[];
  category: string;
  brand: string;
  minPrice: string;
  maxPrice: string;
  currentQuery: string;
}

export function ProductFilters({
  brands,
  category,
  brand,
  minPrice,
  maxPrice,
  currentQuery,
}: ProductFiltersProps) {
  const router = useRouter();

  const previousFilters = useRef({
    category,
    brand,
    minPrice,
    maxPrice,
  });

  useEffect(() => {
    const filtersChanged =
      previousFilters.current.category !== category ||
      previousFilters.current.brand !== brand ||
      previousFilters.current.minPrice !== minPrice ||
      previousFilters.current.maxPrice !== maxPrice;

    if (filtersChanged) {
      document.getElementById("products-list")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    previousFilters.current = {
      category,
      brand,
      minPrice,
      maxPrice,
    };
  }, [category, brand, minPrice, maxPrice]);

  // Update one query parameter while preserving the others
  function updateQuery(key: string, value: string) {
    const params = new URLSearchParams(currentQuery);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("page");

    const queryString = params.toString();

    router.push(queryString ? `/products?${queryString}` : "/products", {
      scroll: false,
    });
  }

  // Apply price range
  function handlePriceSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const min = String(formData.get("minPrice") ?? "").trim();
    const max = String(formData.get("maxPrice") ?? "").trim();

    if (
      (min && (!Number.isFinite(Number(min)) || Number(min) < 0)) ||
      (max && (!Number.isFinite(Number(max)) || Number(max) < 0))
    ) {
      return;
    }

    if (min && max && Number(min) > Number(max)) {
      return;
    }

    const params = new URLSearchParams(currentQuery);

    if (min) {
      params.set("minPrice", min);
    } else {
      params.delete("minPrice");
    }

    if (max) {
      params.set("maxPrice", max);
    } else {
      params.delete("maxPrice");
    }

    params.delete("page");

    const queryString = params.toString();

    router.push(queryString ? `/products?${queryString}` : "/products", {
      scroll: false,
    });
  }

  // Clear filters but preserve search
  function clearFilters() {
    const params = new URLSearchParams(currentQuery);

    params.delete("category");
    params.delete("brand");
    params.delete("minPrice");
    params.delete("maxPrice");
    params.delete("page");

    const queryString = params.toString();

    router.push(queryString ? `/products?${queryString}` : "/products", {
      scroll: false,
    });
  }

  return (
    <aside className="h-fit space-y-6 rounded-xl border border-border bg-card p-5">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>

        <button
          type="button"
          onClick={clearFilters}
          className="text-sm font-medium text-brand-primary hover:text-brand-accent"
        >
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <h3 className="font-semibold">Category</h3>

        <select
          value={category}
          onChange={(event) => updateQuery("category", event.target.value)}
          aria-label="Filter by category"
          className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
        >
          <option value="">All Categories</option>

          {storeCategories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <div className="border-t border-border" />

      {/* Brand Filter */}
      <div className="space-y-3">
        <h3 className="font-semibold">Brand</h3>

        <select
          value={brand}
          onChange={(event) => updateQuery("brand", event.target.value)}
          aria-label="Filter by brand"
          className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
        >
          <option value="">All Brands</option>

          {brands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="border-t border-border" />

      {/* Price Filter */}
      <form onSubmit={handlePriceSubmit} className="space-y-3">
        <h3 className="font-semibold">Price Range</h3>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label htmlFor="minPrice" className="text-xs text-muted-foreground">
              Min Price ($)
            </label>

            <input
              id="minPrice"
              name="minPrice"
              type="number"
              min="0"
              defaultValue={minPrice}
              placeholder="0"
              className="h-10 w-full rounded-lg border border-border px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="maxPrice" className="text-xs text-muted-foreground">
              Max Price ($)
            </label>

            <input
              id="maxPrice"
              name="maxPrice"
              type="number"
              min="0"
              defaultValue={maxPrice}
              placeholder="Any"
              className="h-10 w-full rounded-lg border border-border px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-brand-accent"
        >
          Apply Price
        </button>
      </form>
    </aside>
  );
}
