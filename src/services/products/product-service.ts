import type {
  Product,
  ProductsResponse,
  GetProductsOptions,
} from "@/types/product";

const API_BASE_URL = "https://dummyjson.com";

export async function getProducts({
  limit = 30,
  skip = 0,
  category,
  search,
  sortBy,
  order,
}: GetProductsOptions = {}): Promise<ProductsResponse> {
  // Determine the API endpoint
  let endpoint = `${API_BASE_URL}/products`;

  if (search) {
    endpoint += "/search";
  } else if (category) {
    endpoint += `/category/${encodeURIComponent(category)}`;
  }

  // Build query parameters
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  if (search) {
    params.set("q", search);
  }

  if (sortBy) {
    params.set("sortBy", sortBy);
  }

  if (order) {
    params.set("order", order);
  }

  const response = await fetch(`${endpoint}?${params.toString()}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  return (await response.json()) as ProductsResponse;
}

export async function getProductsByCategory(
  category: string,
  limit = 30
): Promise<ProductsResponse> {
  return getProducts({ category, limit });
}

export async function getTopRatedProducts(
  limit = 8
): Promise<ProductsResponse> {
  const categories = ["smartphones", "mobile-accessories"];

  const results = await Promise.all(
    categories.map((category) =>
      getProducts({
        category,
        limit,
        sortBy: "rating",
        order: "desc",
      })
    )
  );

  const products = results.flatMap((result) => result.products);

  const sortedProducts = products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);

  return {
    products: sortedProducts,
    total: results.reduce((total, result) => total + result.total, 0),
    skip: 0,
    limit,
  };
}

export async function getProductById(
  id: number
): Promise<Product | null> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    next: { revalidate: 3600 },
  });

  // Product not found
  if (response.status === 404) {
    return null;
  }

  // Other API errors
  if (!response.ok) {
    throw new Error("Failed to fetch product.");
  }

  return (await response.json()) as Product;
}
