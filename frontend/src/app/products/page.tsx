import { redirect } from "next/navigation";
import Pagination from "./_components/Pagination";
import ProductCard from "./_components/ProductCard";
import SortSelect from "./_components/SortSelect";
import { PRODUCTS_PAGE_SIZE } from "./_lib/constants.mjs";
import { getProducts } from "./_lib/product";
import {
  parseProductPage,
  parseProductSort,
  productsPageHref,
} from "./_lib/productLinks";

export default async function ProductsPage({
  searchParams,
}: PageProps<"/products">) {
  const params = await searchParams;
  const requestedPage = parseProductPage(params.page);
  const sort = parseProductSort(params.sort);
  if (requestedPage === null) {
    redirect(productsPageHref({ page: 1, sort }));
  }
  const query = { page: requestedPage, sort };
  const { items, total, pageSize } = await getProducts(
    query,
    PRODUCTS_PAGE_SIZE,
  );
  const totalPages = Math.ceil(total / pageSize);
  // 如果请求的页码超过最大页码，则重定向到最后一页；当商品列表为空时，仍允许访问第 1 页
  if (requestedPage > Math.max(1, totalPages)) {
    redirect(productsPageHref({ page: totalPages, sort }));
  }

  return (
    <main className="mx-auto max-w-[1680px] px-4 pt-7 pb-16 md:px-8 md:pt-10 xl:px-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 md:mb-7">
        <h1 className="flex items-baseline gap-2 text-2xl font-semibold md:gap-3 md:text-3xl">
          Shoes
          <span className="text-base font-normal text-neutral-500 md:text-xl">
            ({total})
          </span>
        </h1>
        {total > 0 && <SortSelect sort={sort} />}
      </div>
      {total === 0 ? (
        <div className="py-20 text-center">
          <h2 className="text-xl font-semibold">No products available</h2>
          <p className="mt-2 text-neutral-500">Please check back later.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-11 lg:grid-cols-4">
          {items.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              source={query}
              eager={index < 4}
            />
          ))}
        </ul>
      )}
      <Pagination
        currentPage={requestedPage}
        totalPages={totalPages}
        sort={sort}
      />
    </main>
  );
}
