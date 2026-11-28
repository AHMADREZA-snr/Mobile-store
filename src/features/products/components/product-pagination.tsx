"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  currentQuery: string;
}

export function ProductPagination({
  currentPage,
  totalPages,
  currentQuery,
}: ProductPaginationProps) {
  const router = useRouter();

  function handlePageChange(page: number) {
    const params = new URLSearchParams(currentQuery);

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    const queryString = params.toString();

    router.push(queryString ? `/products?${queryString}` : "/products", {
      scroll: false,
    });
  }

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Product pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {/* Previous Button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="flex h-10 items-center gap-1 rounded-lg border border-border px-3 text-sm transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft size={16} />
        <span>Previous</span>
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        const isActive = page === currentPage;

        return (
          <button
            key={page}
            type="button"
            onClick={() => handlePageChange(page)}
            aria-label={`Go to page ${page}`}
            aria-current={isActive ? "page" : undefined}
            className={`h-10 min-w-10 rounded-lg border px-3 text-sm font-medium transition-colors ${
              isActive
                ? "border-brand-primary bg-brand-primary text-primary-foreground"
                : "border-border hover:bg-muted"
            }`}
          >
            {page}
          </button>
        );
      })}

      {/* Next Button */}
      <button
        type="button"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="flex h-10 items-center gap-1 rounded-lg border border-border px-3 text-sm transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
      >
        <span>Next</span>
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
