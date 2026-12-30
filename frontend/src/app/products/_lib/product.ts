import { fetchJson, HttpError } from "../../../lib/fetchJson";

export interface Product {
  id: string;
  name: string;
  image: string;
  category: string;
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
}

export function getProducts({ page, sort }: ProductQuery, pageSize: number) {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });
  if (sort !== "featured") params.set("sort", sort);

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
