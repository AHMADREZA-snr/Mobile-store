import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { storeCategories } from "@/config/categories";
import { SITE_URL } from "@/lib/site";

interface ProductBreadcrumbProps {
  category: string;
  productTitle: string;
  productId: number;
}

export function ProductBreadcrumb({
  category,
  productTitle,
  productId,
}: ProductBreadcrumbProps) {
  const currentCategory = storeCategories.find(
    (item) => item.slug === category,
  );

  const categoryName = currentCategory?.name ?? category;

  const productUrl = `${SITE_URL}/products`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryName,
        item: `${productUrl}?category=${encodeURIComponent(category)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: productTitle,
        item: `${SITE_URL}/products/${productId}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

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

          <li aria-current="page" className="font-medium text-foreground">
            {productTitle}
          </li>
        </ol>
      </nav>
    </>
  );
}
