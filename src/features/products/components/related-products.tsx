
import { getProductsByCategory } from "@/services/products/product-service";
import { ProductCard } from "./product-card";

interface RelatedProductsProps {
  category: string;
  currentProductId: number;
}

export async function RelatedProducts({
  category,
  currentProductId,
}: RelatedProductsProps) {
  const data = await getProductsByCategory(category, 10);

  const relatedProducts = data.products
    .filter((product) => product.id !== currentProductId)
    .slice(0, 4);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-brand-primary">
          YOU MAY ALSO LIKE
        </p>

        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Related Products
        </h2>

        <p className="text-sm text-muted-foreground">
          Discover more products from the same category.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
