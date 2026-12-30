export function parseProductPage(page: string | string[] | undefined) {
  // 将字符串转换为数字，缺省时使用第 1 页
  const requestedPage = Number(page ?? 1);
  return !Array.isArray(page) &&
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
    ? requestedPage
    : null;
}

export function productsPageHref(page: number, productId?: string) {
  const path = productId ? `/products/${productId}` : "/products";
  return page <= 1 ? path : `${path}?page=${page}`;
}
