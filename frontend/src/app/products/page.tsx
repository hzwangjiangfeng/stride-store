import { redirect } from "next/navigation";
import Pagination from "./_components/Pagination";
import ProductCard from "./_components/ProductCard";
import ProductFilters from "./_components/ProductFilters";
import { getProducts } from "./_lib/product";
import { parseProductQuery, productsPageHref } from "./_lib/productLinks";

export default async function ProductsPage({
  searchParams,
}: PageProps<"/products">) {
  const { query, invalidPage } = parseProductQuery(await searchParams);
  if (invalidPage) redirect(productsPageHref(query));
  const { items, total, pageSize } = await getProducts(query);
  const totalPages = Math.ceil(total / pageSize);
  // 如果请求的页码超过最大页码，则重定向到最后一页；当商品列表为空时，仍允许访问第 1 页
  if (query.page > Math.max(1, totalPages)) {
    redirect(productsPageHref({ ...query, page: totalPages }));
  }
  // 用户是否勾选任何筛选条件
  const filtered = Object.values(query.filters).some(
    (values) => values.length > 0,
  );
  return (
    <main className="mx-auto max-w-[1680px] px-4 pt-7 pb-16 md:px-8 md:pt-10 xl:px-14">
      <ProductFilters query={query} total={total}>
        {total === 0 ? (
          <div className="py-20 text-center">
            <h2 className="text-xl font-semibold">
              {filtered ? "No matching products" : "No products available"}
            </h2>
            <p className="mt-2 text-neutral-500">
              {filtered
                ? "Try changing or clearing your filters."
                : "Please check back later."}
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-11 lg:grid-cols-4 lg:group-data-[filters=visible]:grid-cols-3">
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
        <Pagination query={query} totalPages={totalPages} />
      </ProductFilters>
    </main>
  );
}
