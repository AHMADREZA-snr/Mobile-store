
export default function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 py-10">
      {/* Page Header */}
      <div className="mb-8 space-y-3">
        <div className="h-8 w-48 animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-64 animate-pulse rounded-md bg-muted" />
      </div>

      {/* Products Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        {/* Filters Skeleton */}
        <div className="hidden space-y-6 lg:block">
          <div className="h-10 animate-pulse rounded-md bg-muted" />
          <div className="h-32 animate-pulse rounded-md bg-muted" />
          <div className="h-32 animate-pulse rounded-md bg-muted" />
        </div>

        {/* Products Skeleton */}
        <div>
          <div className="mb-6 flex justify-between">
            <div className="h-10 w-40 animate-pulse rounded-md bg-muted" />
            <div className="h-10 w-36 animate-pulse rounded-md bg-muted" />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="space-y-3 rounded-xl border border-border p-3"
              >
                <div className="aspect-square animate-pulse rounded-lg bg-muted" />

                <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />

                <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />

                <div className="h-9 w-full animate-pulse rounded-lg bg-muted" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
