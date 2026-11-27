"use client";

import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
  ArrowLeftRight,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useCompare } from "@/context/compare-context";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Smartphones", href: "/products" },
  { label: "Accessories", href: "/products" },
  { label: "Deals", href: "/products" },
];

export function Header() {
  const [isMenuOpen, setIsmenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { compareCount } = useCompare();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="flex max-w-7xl mx-auto items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-foreground"
        >
          MOBILE<span className="text-brand-primary">.</span>
        </Link>

        {/* Desktop Search */}
        <div className="hidden max-w-md flex-1 md:block">
          <div className="flex items-center gap-3 border border-border rounded-lg px-4 py-2.5 bg-white">
            <Search className="size-4 text-muted-foreground" />

            <input
              type="search"
              placeholder="Search smartphones and accessories..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-brand-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/wishlist"
            aria-label={`Wishlist with ${wishlistCount} items`}
            className="relative rounded-full p-2 transition-colors hover:bg-accent"
          >
            <Heart size={20} />

            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-white">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative rounded-lg p-2 transition-colors hover:bg-accent"
          >
            <ShoppingBag className="size-5" />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/compare"
            aria-label="Compare products"
            className="relative flex items-center justify-center"
          >
            <ArrowLeftRight size={22} />

            {compareCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-primary px-1 text-xs text-white">
                {compareCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsmenuOpen(!isMenuOpen)}
            className="rounded-lg hover:bg-accent p-2 transition-colors lg:hidden"
          >
            {isMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <div className="flex items-center gap-3 rounded-lg border border-border px-4 py-3">
            <Search className="size-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search smartphones and accessories..."
              className="outline-none w-full bg-transparent text-sm"
            />
          </div>

          <nav className="flex flex-col gap-1">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-brand-primary hover:bg-accent p-3 rounded-lg text-sm font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
