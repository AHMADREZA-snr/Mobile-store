import { WishlistList } from "@/features/wishlist/components/wishlist-list";

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          My Wishlist
        </h1>

        <p className="text-sm text-muted-foreground">
          Your favorite products in one place.
        </p>
      </div>

      <WishlistList />
    </div>
  );
}