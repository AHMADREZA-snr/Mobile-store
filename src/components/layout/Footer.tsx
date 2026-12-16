import { Smartphone } from "lucide-react";
import Link from "next/link";

const footerGroups = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping Cart", href: "/cart" },
    ],
  },
  {
    title: "Categories",
    links: [
      {
        label: "Smartphones",
        href: "/products?category=smartphones",
      },
      {
        label: "Accessories",
        href: "/products?category=mobile-accessories",
      },
      {
        label: "Deals",
        href: "/products?deals=true",
      },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Contact Us", href: "/account" },
      { label: "My Account", href: "/account" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
];

const CURRENT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold"
            >
              <Smartphone className="size-6 text-brand-primary" />
              <span>
                Mobile<span className="text-brand-primary">.</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              Your destination for the latest smartphones and mobile
              accessories.
            </p>
          </div>

          {/* links */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-brand-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* copy right */}
        <div className="mt-12 border-t border-border pt-6">
          <p className="text-center text-sm text-muted-foreground">
            © {CURRENT_YEAR} Mobile Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
