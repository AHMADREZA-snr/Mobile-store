import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { SITE_URL } from "@/lib/site";
import { getProductById } from "@/services/products/product-service";

import { ProductGallery } from "@/features/products/components/product-gallery";
import { ProductInformation } from "@/features/products/components/product-information";
import { ProductPurchasePanel } from "@/features/products/components/product-purchase-panel";
import { RelatedProducts } from "@/features/products/components/related-products";
import { ReviewForm } from "@/features/products/components/review-form";
import { ReviewList } from "@/features/products/components/review-list";
import { ReviewSummary } from "@/features/products/components/review-summary";
import { ProductBreadcrumb } from "@/features/products/components/product-breadcrumb";

interface ProductDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Generate SEO metadata for each product
export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { id } = await params;

  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  const product = await getProductById(productId);

  if (!product) {
    notFound();
  }

  const title = product.title;

  const description =
    product.description.length > 160
      ? `${product.description.slice(0, 157).trim()}...`
      : product.description;

  return {
    title,
    description,

    alternates: {
      canonical: `${SITE_URL}/products/${product.id}`,
    },

    openGraph: {
      type: "website",
      title: `${title} | Mobile Store`,
      description,
      images: product.thumbnail
        ? [
            {
              url: product.thumbnail,
              alt: product.title,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title: `${title} | Mobile Store`,
      description,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
  };
}

// Product page loading fallback
function ProductDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10 animate-pulse">
      <div className="h-5 w-48 rounded bg-muted" />

      <div className="grid gap-10 md:grid-cols-2">
        <div className="aspect-square rounded-xl bg-muted" />

        <div className="space-y-6">
          <div className="h-8 w-3/4 rounded bg-muted" />
          <div className="h-5 w-1/3 rounded bg-muted" />
          <div className="h-10 w-1/2 rounded bg-muted" />
          <div className="h-24 rounded bg-muted" />
          <div className="h-12 w-full rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

// Async product content
async function ProductDetailsContent({ params }: ProductDetailsPageProps) {
  // 1. Get the product ID from URL
  const { id } = await params;

  // 2. Convert ID from string to number
  const productId = Number(id);

  // 3. Validate the ID
  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  // 4. Fetch product data
  const product = await getProductById(productId);

  // 5. Handle product not found
  if (!product) {
    notFound();
  }

  // Calculate discounted price
  const discountedPrice = Number(
    (
      product.price -
      (product.price * product.discountPercentage) / 100
    ).toFixed(2),
  );

  const productUrl = `${SITE_URL}/products/${product.id}`;

  // Product Structured Data (JSON-LD)
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image:
      product.images.length > 0
        ? product.images
        : product.thumbnail
          ? [product.thumbnail]
          : [],
    url: productUrl,

    ...(product.brand && {
      brand: {
        "@type": "Brand",
        name: product.brand,
      },
    }),

    category: product.category,

    offers: {
      "@type": "Offer",
      url: productUrl,
      price: discountedPrice,
      priceCurrency: "USD",
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <ProductBreadcrumb
        category={product.category}
        productTitle={product.title}
        productId={product.id}
      />

      <div className="grid gap-10 md:grid-cols-2">
        <ProductGallery
          images={
            product.images.length > 0
              ? product.images
              : product.thumbnail
                ? [product.thumbnail]
                : []
          }
          title={product.title}
        />

        <div className="space-y-6">
          <ProductInformation product={product} />

          <ProductPurchasePanel product={product} />
        </div>
      </div>

      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Reviews & Ratings</h2>

          <p className="text-sm text-muted-foreground">
            Share your experience and read what others think.
          </p>
        </div>

        <ReviewSummary productId={product.id} />

        <ReviewForm productId={product.id} />

        <ReviewList productId={product.id} />
      </section>

      <RelatedProducts
        category={product.category}
        currentProductId={product.id}
      />
    </div>
  );
}

// Main page
export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <Suspense fallback={<ProductDetailsSkeleton />}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}
