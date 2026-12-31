import Image from "next/image";
import Link from "next/link";
import type { Product, ProductQuery } from "../_lib/product";
import { productCategoryLabel } from "../_lib/productFilters";
import { productsPageHref } from "../_lib/productLinks";

export default function ProductCard({
  product,
  source,
  eager,
}: {
  product: Product;
  source: ProductQuery;
  eager: boolean;
}) {
  return (
    <li>
      <Link
        href={productsPageHref(source, product.id)}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div className="relative aspect-square bg-[#f5f5f5]">
          <Image
            fill
            loading={eager ? "eager" : "lazy"}
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            sizes="(min-width: 1680px) 377px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-contain mix-blend-multiply"
          />
        </div>
        <h2 className="mt-3 text-[15px] font-semibold group-hover:underline underline-offset-4 md:mt-4 md:text-lg">
          {product.name}
        </h2>
        <div className="mt-1 grow text-[13px] leading-relaxed text-neutral-600 md:text-sm">
          <p>{productCategoryLabel(product.gender, product.category)}</p>
          <p>{product.color}</p>
        </div>
        <p className="mt-2 text-sm font-semibold md:text-base">
          ¥{product.price / 100}
        </p>
      </Link>
    </li>
  );
}
