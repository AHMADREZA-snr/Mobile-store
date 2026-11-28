
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

interface ProductSearchProps {
  initialSearch: string;
  currentQuery: string;
}

export function ProductSearch({
  initialSearch,
  currentQuery,
}: ProductSearchProps) {
  const [searchState, setSearchState] = useState({
    initialSearch,
    value: initialSearch,
  });

  const value =
    searchState.initialSearch === initialSearch
      ? searchState.value
      : initialSearch;

  const isUserTyping = useRef(false);

  const router = useRouter();
  const pathname = usePathname();

  function handleSearchChange(newValue: string) {
    isUserTyping.current = true;

    setSearchState({
      initialSearch,
      value: newValue,
    });
  }

  useEffect(() => {
    if (!isUserTyping.current) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(currentQuery);
      const search = value.trim();

      const currentParams = new URLSearchParams(currentQuery);

      if (currentParams.get("search") === (search || null)) {
        isUserTyping.current = false;
        return;
      }

      if (search) {
        params.set("search", search);
      } else {
        params.delete("search");
      }

      params.delete("page");

      const queryString = params.toString();
      const url = queryString ? `${pathname}?${queryString}` : pathname;

      isUserTyping.current = false;

      router.replace(url, { scroll: false });
    }, 400);

    return () => clearTimeout(timer);
  }, [value, currentQuery, pathname, router]);

  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />

      <input
        type="search"
        value={value}
        onChange={(event) => handleSearchChange(event.target.value)}
        placeholder="Search smartphones and accessories..."
        aria-label="Search products"
        className="h-12 w-full rounded-lg border border-border bg-background pl-10 pr-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
      />

      {value && (
        <button
          type="button"
          onClick={() => handleSearchChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
