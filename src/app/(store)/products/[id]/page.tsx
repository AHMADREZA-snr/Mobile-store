import { ProductGallery } from "@/features/products/components/product-gallery";
import { notFound } from "next/navigation";

import { ProductInformation } from "@/features/products/components/product-information";
import { getProductById } from "@/services/products/product-service";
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

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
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

  // 7. Render product details
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ProductBreadcrumb
        category={product.category}
        productTitle={product.title}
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
