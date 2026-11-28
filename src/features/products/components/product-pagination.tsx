"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  currentQuery: string;
  totalProducts: number;
  pageSize: number;
}

function getPaginationItems(
  currentPage: number,
  totalPages: number,
): (number | "...")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "...",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

export function ProductPagination({
  currentPage,
  totalPages,
  currentQuery,
  totalProducts,
  pageSize,
}: ProductPaginationProps) {
  const router = useRouter();

  const previousPage = useRef(currentPage);

  useEffect(() => {
    if (previousPage.current !== currentPage) {
      document.getElementById("products-list")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      previousPage.current = currentPage;
    }
  }, [currentPage]);

  const startItem = (currentPage - 1) * pageSize + 1;

  const endItem = Math.min(currentPage * pageSize, totalProducts);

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
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Showing {startItem}–{endItem} of {totalProducts} products
        </p>

        <p className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </p>
      </div>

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
        {getPaginationItems(currentPage, totalPages).map((item, index) => {
          if (item === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                className="flex h-10 min-w-10 items-center justify-center text-muted-foreground"
              >
                ...
              </span>
            );
          }

          const isActive = item === currentPage;

          return (
            <button
              key={item}
              type="button"
              onClick={() => handlePageChange(item)}
              aria-label={`Go to page ${item}`}
              aria-current={isActive ? "page" : undefined}
              className={`h-10 min-w-10 rounded-lg border px-3 text-sm font-medium transition-colors ${
                isActive
                  ? "border-brand-primary bg-brand-primary text-primary-foreground"
                  : "border-border hover:bg-muted"
              }`}
            >
              {item}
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
    </>
  );
}
