
"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

export function ProductSearchScroll() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search");

  const previousSearch = useRef(search);

  useEffect(() => {
    if (previousSearch.current === search) return;

    previousSearch.current = search;

    if (!search) return;

    document.getElementById("products-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [search]);

  return null;
}
