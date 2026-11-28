
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { storeCategories } from "@/config/categories";

interface ProductBreadcrumbProps {
  category: string;
  productTitle: string;
}

export function ProductBreadcrumb({
  category,
  productTitle,
}: ProductBreadcrumbProps) {
  const currentCategory = storeCategories.find(
    (item) => item.slug === category,
  );

  const categoryName = currentCategory?.name ?? category;

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        <li>
          <Link
            href="/"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight size={14} className="text-muted-foreground" />
        </li>

        <li>
          <Link
            href={`/products?category=${category}`}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {categoryName}
          </Link>
        </li>

        <li aria-hidden="true">
          <ChevronRight size={14} className="text-muted-foreground" />
        </li>

        <li
          aria-current="page"
          className="font-medium text-foreground"
        >
          {productTitle}
        </li>
      </ol>
    </nav>
  );
}
