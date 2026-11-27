import { CheckoutContent } from "@/features/checkout/components/checkout-content";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Checkout
        </h1>

        <p className="text-sm text-muted-foreground">
          Complete your information to continue.
        </p>
      </div>

      <CheckoutContent />
    </div>
  );
}