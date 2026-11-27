import { CartList } from "@/features/cart/components/cart-list";
import { CartSummary } from "@/features/cart/components/cart-summary";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-10 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Shopping Cart
        </h1>

        <p className="text-sm text-muted-foreground">
          Review your items and manage your order.
        </p>
      </div>

      {/* Cart Content */}
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_360px]">
        <section>
          <CartList />
        </section>

        <aside>
          <CartSummary />
        </aside>
      </div>
    </div>
  );
}