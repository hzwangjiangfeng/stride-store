import type { ProductQuery, ProductSort } from "./product";
import { filterGroups, parseFilters } from "./productFilters";

export function parseProductQuery(
  params: Record<string, string | string[] | undefined>,
) {
  // 将字符串转换为数字，缺省时使用第 1 页
  const page = Number(params.page ?? 1);
  const invalidPage =
    Array.isArray(params.page) || !Number.isSafeInteger(page) || page < 1;
  const query: ProductQuery = {
    page: invalidPage ? 1 : page,
    sort: parseProductSort(params.sort),
    filters: parseFilters(params),
  };
  return { query, invalidPage };
}

export function parseProductSort(
  sort: string | string[] | undefined,
): ProductSort {
  return sort === "price-asc" || sort === "price-desc" ? sort : "featured";
}

export function productSearchParams({ sort, filters }: ProductQuery) {
  const params = new URLSearchParams();
  for (const { key } of filterGroups) {
    for (const value of filters[key]) params.append(key, value);
  }
  if (sort !== "featured") params.set("sort", sort);
  return params;
}

export function productsPageHref(query: ProductQuery, productId?: string) {
  const path = productId ? `/products/${productId}` : "/products";
  const params = productSearchParams(query);
  if (query.page > 1) params.set("page", String(query.page));
  return params.size ? `${path}?${params}` : path;
}
