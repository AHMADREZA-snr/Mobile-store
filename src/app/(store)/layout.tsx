import Footer from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import { CartProvider } from "@/context/cart-context";
import { WishlistProvider } from "@/context/wishlist-context";
import { CompareProvider } from "@/context/compare-context";
import { RecentlyViewedProvider } from "@/context/recently-viewed-context";
import { ReviewProvider } from "@/context/review-context";
import { BackToTop } from "@/components/shared/back-to-top";

import type { ReactNode } from "react";

export default function StoreLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <CartProvider>
      <WishlistProvider>
        <CompareProvider>
          <RecentlyViewedProvider>
            <ReviewProvider>
              <Header />

              <main className="min-h-screen flex-1">{children}</main>

              <Footer />
              <BackToTop />
            </ReviewProvider>
          </RecentlyViewedProvider>
        </CompareProvider>
      </WishlistProvider>
    </CartProvider>
  );
}
