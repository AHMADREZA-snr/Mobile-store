"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function ProductSearchScroll() {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    const shouldScroll =
      sessionStorage.getItem("header-search-scroll") === "true";

    if (!shouldScroll || pathname !== "/products") return;

    sessionStorage.removeItem("header-search-scroll");

    document.getElementById("products-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [pathname, searchParams]);

  return null;
}
