export interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    thumbnail: string;
    images: string[];
}

export interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

export type ProductSortField =
  | "title"
  | "price"
  | "rating"
  | "discountPercentage";

export type SortOrder = "asc" | "desc";

export interface GetProductsOptions {
  limit?: number;
  skip?: number;
  category?: string;
  search?: string;
  sortBy?: ProductSortField;
  order?: SortOrder;
}

export interface ProductFilterOptions {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
}