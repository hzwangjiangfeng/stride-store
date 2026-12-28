import { fetchJson } from "../../lib/fetchJson";

export interface Product {
  id: string;
  name: string;
  image: string;
  category: string;
  color: string;
  price: number; // Price in hundredths of a yuan
}

export function getProducts() {
  return fetchJson<Product[]>("/api/products", { cache: "no-store" });
}
