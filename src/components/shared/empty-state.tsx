
import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title = "No products found",
  description = "Try changing your search or filters to find what you're looking for.",
  actionLabel = "Clear Filters",
  actionHref = "/products",
}: EmptyStateProps) {
  return (
    <div className="flex min-h-87.5 flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-muted">
        <SearchX className="size-8 text-muted-foreground" />
      </div>

      <h2 className="mb-2 text-xl font-semibold">
        {title}
      </h2>

      <p className="mb-6 max-w-md text-sm text-muted-foreground">
        {description}
      </p>

      <Button render={<Link href={actionHref} />}>
        {actionLabel}
      </Button>
    </div>
  );
}
