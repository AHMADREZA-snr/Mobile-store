import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface OrderConfirmationProps {
  orderNumber: string;
}

export function OrderConfirmation({
  orderNumber,
}: OrderConfirmationProps) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-border px-6 py-12 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400">
        <CheckCircle2 size={34} />
      </div>

      <h2 className="text-2xl font-bold">
        Order Placed Successfully!
      </h2>

      <p className="mt-3 text-sm text-muted-foreground">
        Your demo order has been completed successfully.
      </p>

      <div className="mt-8 w-full rounded-xl bg-muted p-5">
        <p className="text-sm text-muted-foreground">
          Order Number
        </p>

        <p className="mt-2 font-semibold tracking-wide">
          {orderNumber}
        </p>
      </div>

      <p className="mt-5 text-xs text-muted-foreground">
        This is a demo checkout. No real order or payment has been processed.
      </p>

      <Link
        href="/products"
        className="mt-8 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Continue Shopping
      </Link>
    </div>
  );
}