import { getProducts } from "./product";
import ProductCard from "./ProductCard";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="mx-auto max-w-[1680px] px-4 pt-7 pb-16 md:px-8 md:pt-10 xl:px-14">
      <h1 className="mb-5 flex items-baseline gap-2 text-2xl font-semibold md:mb-7 md:gap-3 md:text-3xl">
        Shoes
        <span className="text-base font-normal text-neutral-500 md:text-xl">
          ({products.length})
        </span>
      </h1>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-11 lg:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} eager={index < 4} />
        ))}
      </ul>
    </main>
  );
}
