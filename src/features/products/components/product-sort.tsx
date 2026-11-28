"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "title-asc"
  | "discount-desc";

interface ProductSortProps {
  sort: SortOption;
  currentQuery: string;
}

export function ProductSort({ sort, currentQuery }: ProductSortProps) {
  const router = useRouter();

  const previousSort = useRef(sort);

  useEffect(() => {
    if (previousSort.current !== sort) {
      document.getElementById("products-list")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      previousSort.current = sort;
    }
  }, [sort]);

  function handleSortChange(value: SortOption) {
    const params = new URLSearchParams(currentQuery);

    if (value === "default") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }

    params.delete("page");

    const queryString = params.toString();

    router.push(queryString ? `/products?${queryString}` : "/products", {
      scroll: false,
    });
  }

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="product-sort"
        className="whitespace-nowrap text-sm font-medium"
      >
        Sort by:
      </label>

      <select
        id="product-sort"
        value={sort}
        onChange={(event) => handleSortChange(event.target.value as SortOption)}
        className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
      >
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
        <option value="title-asc">Name: A to Z</option>
        <option value="discount-desc">Biggest Discount</option>
      </select>
    </div>
  );
}
