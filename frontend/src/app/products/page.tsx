import { redirect } from "next/navigation";
import { PRODUCTS_PAGE_SIZE } from "./constants.mjs";
import Pagination, { productsPageHref } from "./Pagination";
import { getProducts } from "./product";
import ProductCard from "./ProductCard";

export default async function ProductsPage({
  searchParams,
}: PageProps<"/products">) {
  const { page } = await searchParams;
  // 将字符串转换为数字，缺省时使用第 1 页
  const requestedPage = Number(page ?? 1);
  // 非法页码重定向到第 1 页
  if (
    Array.isArray(page) ||
    !Number.isSafeInteger(requestedPage) ||
    requestedPage < 1
  ) {
    redirect("/products");
  }
  const { items, total, pageSize } = await getProducts(
    requestedPage,
    PRODUCTS_PAGE_SIZE,
  );
  // 计算总页数：向上取整
  const totalPages = Math.ceil(total / pageSize);
  // 如果请求的页码超过最大页码，则重定向到最后一页；当商品列表为空时，仍允许访问第 1 页
  if (requestedPage > Math.max(1, totalPages)) {
    redirect(productsPageHref(totalPages));
  }

  return (
    <main className="mx-auto max-w-[1680px] px-4 pt-7 pb-16 md:px-8 md:pt-10 xl:px-14">
      <h1 className="mb-5 flex items-baseline gap-2 text-2xl font-semibold md:mb-7 md:gap-3 md:text-3xl">
        Shoes
        <span className="text-base font-normal text-neutral-500 md:text-xl">
          ({total})
        </span>
      </h1>
      {total === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-xl font-semibold">No products available</h2>
          <p className="mt-2 text-neutral-500">Please check back later.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-11 lg:grid-cols-4">
          {items.map((product, index) => (
            <ProductCard key={product.id} product={product} eager={index < 4} />
          ))}
        </ul>
      )}
      <Pagination currentPage={requestedPage} totalPages={totalPages} />
    </main>
  );
}
