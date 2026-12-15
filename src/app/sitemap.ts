
import type { MetadataRoute } from "next";

import { getProductsByCategory } from "@/services/products/product-service";

const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const categories = ["smartphones", "mobile-accessories"];

    // Fetch products from our supported categories
    const categoryResults = await Promise.all(
        categories.map((category) =>
            getProductsByCategory(category, 100)
        )
    );

    // Static pages
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: SITE_URL,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${SITE_URL}/products`,
            changeFrequency: "daily",
            priority: 0.9,
        },
        ...categories.map((category) => ({
            url: `${SITE_URL}/products?category=${category}`,
            changeFrequency: "weekly" as const,
            priority: 0.8,
        })),
    ];

    // Dynamic product pages
    const productPages: MetadataRoute.Sitemap =
        categoryResults.flatMap((result) =>
            result.products.map((product) => ({
                url: `${SITE_URL}/products/${product.id}`,
                changeFrequency: "weekly" as const,
                priority: 0.7,
            }))
        );

    return [...staticPages, ...productPages];
}
