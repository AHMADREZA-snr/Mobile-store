import { X } from "lucide-react";

import { getProducts } from "@/services/products/product-service";
import { storeCategories } from "@/config/categories";

import { EmptyState } from "@/components/shared/empty-state";

import { ProductPagination } from "@/features/products/components/product-pagination";
import { ProductList } from "@/features/products/components/product-list";
import { ProductSearch } from "@/features/products/components/product-search";
import { ProductFilters } from "@/features/products/components/product-filters";
import { ProductSort } from "@/features/products/components/product-sort";
import Link from "next/link";

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
    deals?: string;
  }>;
}

const validSortOptions = [
  "default",
  "price-asc",
  "price-desc",
  "rating-desc",
  "title-asc",
  "discount-desc",
] as const;

type SortOption = (typeof validSortOptions)[number];

const PRODUCTS_PER_PAGE = 8;

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;

  // 1. Read and normalize URL parameters
  const search = params.search?.trim().toLowerCase();
  const category = params.category?.toLowerCase();
  const brand = params.brand?.toLowerCase();
  const dealsOnly = params.deals === "true";

  const hasActiveFilters = Boolean(
    search ||
    category ||
    brand ||
    params.minPrice ||
    params.maxPrice ||
    dealsOnly,
  );

  const minPrice = params.minPrice ? Number(params.minPrice) : undefined;

  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;

  const sort: SortOption = validSortOptions.includes(params.sort as SortOption)
    ? (params.sort as SortOption)
    : "default";

  const requestedPage = Number(params.page);

  const page =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  // 2. Fetch products from API
  const data = await getProducts({
    search,
    limit: 0,
  });

  // 3. Keep only products belonging to our store categories
  const allowedCategories = new Set<string>(
    storeCategories.map((category) => category.slug),
  );

  const storeProducts = data.products.filter((product) =>
    allowedCategories.has(product.category),
  );

  // 4. Filter products
  const filteredProducts = storeProducts.filter((product) => {
    const matchesSearch =
      !search ||
      product.title.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search);

    const matchesCategory =
      !category || product.category.toLowerCase() === category;

    const matchesBrand = !brand || product.brand.toLowerCase() === brand;

    const matchesMinPrice =
      minPrice === undefined ||
      !Number.isFinite(minPrice) ||
      product.price >= minPrice;

    const matchesMaxPrice =
      maxPrice === undefined ||
      !Number.isFinite(maxPrice) ||
      product.price <= maxPrice;

    const matchesDeals = !dealsOnly || product.discountPercentage > 0;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesBrand &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesDeals
    );
  });

  // 5. Sort filtered products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;

      case "price-desc":
        return b.price - a.price;

      case "rating-desc":
        return b.rating - a.rating;

      case "title-asc":
        return a.title.localeCompare(b.title);

      case "discount-desc":
        return b.discountPercentage - a.discountPercentage;

      default:
        return 0;
    }
  });

  // 6. Calculate pagination
  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);

  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE,
  );

  // 6. Get available brands
  const brands = Array.from(
    new Set(storeProducts.map((product) => product.brand).filter(Boolean)),
  ).sort();

  // 7. Preserve current URL parameters
  const queryParams = new URLSearchParams();

  if (params.search) queryParams.set("search", params.search);
  if (params.category) queryParams.set("category", params.category);
  if (params.brand) queryParams.set("brand", params.brand);
  if (params.minPrice) queryParams.set("minPrice", params.minPrice);
  if (params.maxPrice) queryParams.set("maxPrice", params.maxPrice);
  if (dealsOnly) queryParams.set("deals", "true");

  if (sort !== "default") {
    queryParams.set("sort", sort);
  }

  if (currentPage > 1) {
    queryParams.set("page", String(currentPage));
  }

  const clearFiltersHref =
    sort === "default" ? "/products" : `/products?sort=${sort}`;

  // 8. Render page
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-brand-primary">
          {dealsOnly ? "SPECIAL OFFERS" : "OUR COLLECTION"}
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {dealsOnly ? "Deals & Offers" : "All Products"}
        </h1>

        <p className="text-muted-foreground">
          {dealsOnly
            ? "Explore our latest deals and save on your favorite products."
            : "Explore our collection of smartphones and mobile accessories."}
        </p>
      </div>

      {/* Product Search */}
      <ProductSearch
        key={params.search ?? ""}
        initialSearch={params.search ?? ""}
        currentQuery={queryParams.toString()}
      />

      {/* Filters and Products */}
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Sidebar Filters */}
        <ProductFilters
          key={queryParams.toString()}
          brands={brands}
          category={params.category ?? ""}
          brand={params.brand ?? ""}
          minPrice={params.minPrice ?? ""}
          maxPrice={params.maxPrice ?? ""}
          currentQuery={queryParams.toString()}
        />

        {/* Products Section */}
        <div className="min-w-0 space-y-6">
          {/* Products Count and Sorting */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-sm text-muted-foreground">
                Showing {sortedProducts.length} of {storeProducts.length}{" "}
                products
              </p>

              {hasActiveFilters && (
                <Link
                  href={clearFiltersHref}
                  className="flex items-center gap-1 text-sm font-medium text-destructive transition-colors hover:opacity-80"
                >
                  <X className="size-4" />
                  Clear All Filters
                </Link>
              )}
            </div>

            <ProductSort sort={sort} currentQuery={queryParams.toString()} />
          </div>

          {/* Product List */}
          {paginatedProducts.length > 0 ? (
            <ProductList products={paginatedProducts} />
          ) : (
            <EmptyState />
          )}

          {/* Pagination */}
          <ProductPagination
            currentPage={currentPage}
            totalPages={totalPages}
            currentQuery={queryParams.toString()}
          />
        </div>
      </div>
    </div>
  );
}
