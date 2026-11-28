import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  suggestions?: string[];
}

export function EmptyState({
  title = "No products found",
  description = "Try changing your search or filters to find what you're looking for.",
  actionLabel = "Clear Filters",
  actionHref = "/products",
  suggestions = [],
}: EmptyStateProps) {
  return (
    <div className="flex min-h-87.5 flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-muted">
        <SearchX className="size-8 text-muted-foreground" />
      </div>

      <h2 className="mb-2 text-xl font-semibold">{title}</h2>

      <p className="mb-6 max-w-md text-sm text-muted-foreground">
        {description}
      </p>

      {suggestions.length > 0 && (
        <div className="mb-6">
          <p className="mb-3 text-sm font-medium">
            Try searching for one of these brands:
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {suggestions.map((brand) => (
              <Link
                key={brand}
                href={`/products?search=${encodeURIComponent(brand)}`}
                className="rounded-full border border-border bg-secondary px-3 py-1.5 text-sm transition-colors hover:border-brand-primary hover:text-brand-primary"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      )}

      <Button render={<Link href={actionHref} />}>{actionLabel}</Button>
    </div>
  );
}
