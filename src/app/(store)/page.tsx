import { HeroSection } from "@/features/home/components/hero-section";
import { CategorySection } from "@/features/home/components/category-section";
import { PromoBanner } from "@/features/home/components/promo-banner";
import { BenefitsSection } from "@/features/home/components/benefits-section";

import { FeaturedProducts } from "@/features/products/components/featured-products";
import { TopRatedProducts } from "@/features/products/components/top-rated-products";
import { RecentlyViewedProducts } from "@/features/products/components/recently-viewed-products";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-6 lg:space-y-20 lg:px-8 lg:py-12">
      <HeroSection />

      <CategorySection />

      <FeaturedProducts />

      <PromoBanner />

      <TopRatedProducts />

      <BenefitsSection />

      <RecentlyViewedProducts />
    </div>
  );
}
