import type { ProductQuery, ProductSort } from "./product";

export function parseProductPage(page: string | string[] | undefined) {
  // 将字符串转换为数字，缺省时使用第 1 页
  const requestedPage = Number(page ?? 1);
  return !Array.isArray(page) &&
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
    ? requestedPage
    : null;
}

export function parseProductSort(
  sort: string | string[] | undefined,
): ProductSort {
  return sort === "price-asc" || sort === "price-desc" ? sort : "featured";
}

export function productsPageHref(
  { page, sort }: ProductQuery,
  productId?: string,
) {
  const path = productId ? `/products/${productId}` : "/products";
  const params = new URLSearchParams();
  if (sort !== "featured") params.set("sort", sort);
  if (page > 1) params.set("page", String(page));
  return params.size ? `${path}?${params}` : path;
}
