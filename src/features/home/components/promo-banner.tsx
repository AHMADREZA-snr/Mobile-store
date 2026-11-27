
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="overflow-hidden rounded-2xl bg-linear-to-r from-indigo-600 to-violet-600 px-6 py-10 text-white sm:px-10">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="max-w-xl space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-violet-100">
            <Zap className="size-4" />
            SPECIAL COLLECTION
          </div>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Upgrade Your Tech
          </h2>

          <p className="text-sm leading-6 text-violet-100">
            Discover smartphones and accessories that
            bring your everyday experience to the next level.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:bg-violet-100"
        >
          Discover More
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
