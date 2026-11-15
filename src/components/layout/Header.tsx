"use client";

import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Smartphones", href: "/products" },
  { label: "Accessories", href: "/products" },
  { label: "Deals", href: "/products" },
];

export function Header() {
  const [isMenuOpen, setIsmenuOpen] = useState(false);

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
            aria-label="wishlist"
            className="rounded-lg p-2 transition-colors hover:bg-accent"
          >
            <Heart className="size-5" />
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="rounded-lg p-2 transition-colors hover:bg-accent"
          >
            <ShoppingBag className="size-5" />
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
