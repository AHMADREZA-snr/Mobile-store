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
import { useState, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useCompare } from "@/context/compare-context";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Smartphones", href: "/products?category=smartphones" },
  { label: "Accessories", href: "/products?category=mobile-accessories" },
  { label: "Deals", href: "/products?deals=true" },
];

export function Header() {
  const [isMenuOpen, setIsmenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { compareCount } = useCompare();

  function isNavigationActive(href: string) {
    const [path, query] = href.split("?");

    if (path !== pathname) return false;

    if (!query) return pathname === "/";

    const targetParams = new URLSearchParams(query);

    return Array.from(targetParams.entries()).every(
      ([key, value]) => searchParams.get(key) === value,
    );
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    sessionStorage.setItem("header-search-scroll", "true");

    router.push(`/products?search=${encodeURIComponent(query)}`);

    setSearchQuery("");
    setIsmenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-foreground"
        >
          MOBILE<span className="text-brand-primary">.</span>
        </Link>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-md flex-1 md:block"
        >
          <div className="flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-2.5">
            <button
              type="submit"
              aria-label="Search products"
              className="text-muted-foreground transition-colors hover:text-brand-primary"
            >
              <Search className="size-4" />
            </button>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search smartphones and accessories..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </form>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isNavigationActive(item.href) ? "page" : undefined}
              className={`text-sm font-medium transition-colors ${
                isNavigationActive(item.href)
                  ? "text-brand-primary"
                  : "text-muted-foreground hover:text-brand-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/wishlist"
            aria-label={`Wishlist with ${wishlistCount} items`}
            className="relative rounded-full p-2 transition-colors hover:bg-accent"
          >
            <Heart size={20} />

            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-primary-foreground">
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
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-primary-foreground">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/compare"
            aria-label="Compare products"
            className="relative flex items-center justify-center rounded-lg p-2 transition-colors hover:bg-accent"
          >
            <ArrowLeftRight size={22} />

            {compareCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-primary px-1 text-xs text-primary-foreground">
                {compareCount}
              </span>
            )}
          </Link>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsmenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 transition-colors hover:bg-accent lg:hidden"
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
          <form
            onSubmit={handleSearch}
            className="mb-4 flex items-center gap-3 rounded-lg border border-border px-4 py-3"
          >
            <button
              type="submit"
              aria-label="Search products"
              className="text-muted-foreground transition-colors hover:text-brand-primary"
            >
              <Search className="size-4" />
            </button>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search smartphones and accessories..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </form>

          <nav className="flex flex-col gap-1">
            {navigationItems.map((item) => {
              const isActive = isNavigationActive(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsmenuOpen(false)}
                  className={`rounded-lg p-3 text-sm font-medium transition-colors hover:bg-accent hover:text-brand-primary ${
                    isActive
                      ? "bg-accent text-brand-primary"
                      : "text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
