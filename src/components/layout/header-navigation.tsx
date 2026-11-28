
"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Smartphones", href: "/products?category=smartphones" },
  { label: "Accessories", href: "/products?category=mobile-accessories" },
  { label: "Deals", href: "/products?deals=true" },
];

interface HeaderNavigationProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export function HeaderNavigation({
  mobile = false,
  onNavigate,
}: HeaderNavigationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function isNavigationActive(href: string) {
    const [path, query] = href.split("?");

    if (path !== pathname) return false;

    if (!query) return pathname === "/";

    const targetParams = new URLSearchParams(query);

    return Array.from(targetParams.entries()).every(
      ([key, value]) => searchParams.get(key) === value,
    );
  }

  return (
    <nav
      className={
        mobile
          ? "flex flex-col gap-1"
          : "hidden items-center gap-5 lg:flex"
      }
    >
      {navigationItems.map((item) => {
        const isActive = isNavigationActive(item.href);

        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            onClick={onNavigate}
            className={
              mobile
                ? `rounded-lg p-3 text-sm font-medium transition-colors hover:bg-accent hover:text-brand-primary ${
                    isActive
                      ? "bg-accent text-brand-primary"
                      : "text-foreground"
                  }`
                : `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-primary"
                      : "text-muted-foreground hover:text-brand-primary"
                  }`
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
