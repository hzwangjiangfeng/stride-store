import { fetchJson, HttpError } from "../../../lib/fetchJson";
import { PRODUCTS_PAGE_SIZE } from "./constants.mjs";
import type { Category, Filters, Gender } from "./productFilters";
import { productSearchParams } from "./productLinks";

export interface Product {
  id: string;
  name: string;
  image: string;
  gender: Gender;
  category: Category;
  color: string;
  price: number; // Price in hundredths of a yuan
}

export interface SKU {
  id: string;
  size: number;
  stock: number;
}

export type Colorway = Pick<Product, "id" | "color" | "image">;

export interface ProductDetail extends Product {
  description: string;
  images: string[];
  styleId: string;
  colorways: Colorway[];
  skus: SKU[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type ProductSort = "featured" | "price-asc" | "price-desc";

export interface ProductQuery {
  page: number;
  sort: ProductSort;
  filters: Filters;
}

export function getProducts(query: ProductQuery) {
  const params = productSearchParams(query);
  params.set("page", String(query.page));
  params.set("pageSize", String(PRODUCTS_PAGE_SIZE));

  return fetchJson<PaginatedResponse<Product>>(`/api/products?${params}`, {
    cache: "no-store",
  });
}

export async function getProduct(id: string): Promise<ProductDetail | null> {
  try {
    return await fetchJson<ProductDetail>(
      `/api/products/${encodeURIComponent(id)}`,
      {
        cache: "no-store",
      },
    );
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) return null;
    throw error;
  }
}
