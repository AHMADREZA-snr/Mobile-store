import Link from "next/link";
import { ArrowRight, Smartphone } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-[#25234A] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-24">
      <div className="relative z-10 max-w-2xl space-y-6">
        <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-violet-200">
          DISCOVER THE FUTURE OF MOBILE
        </span>

        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Find Your Next
          <span className="block text-violet-300">Smartphone</span>
        </h1>

        <p className="max-w-lg text-sm leading-7 text-violet-100 sm:text-base">
          Discover the latest smartphones and mobile accessories. Find the
          perfect device for your lifestyle.
        </p>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#25234A] transition-colors hover:bg-violet-100"
        >
          Explore Products
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="absolute -right-10 top-1/2 hidden -translate-y-1/2 -rotate-12 md:block lg:right-20">
        <div className="flex size-64 items-center justify-center rounded-[3rem] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm lg:size-80">
          <Smartphone
            className="size-36 text-violet-200 lg:size-48"
            strokeWidth={1}
          />
        </div>
      </div>

      <div className="absolute -right-20 -top-32 size-96 rounded-full bg-violet-500/20 blur-3xl" />
    </section>
  );
}
