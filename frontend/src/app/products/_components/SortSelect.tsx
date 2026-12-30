"use client";

import { useRouter } from "next/navigation";
import type { ProductSort } from "../_lib/product";
import { parseProductSort, productsPageHref } from "../_lib/productLinks";

export default function SortSelect({ sort }: { sort: ProductSort }) {
  const router = useRouter();

  return (
    <label className="relative flex items-center gap-2 text-sm md:text-base">
      <span className="sr-only text-neutral-500 sm:not-sr-only">Sort By</span>
      <select
        value={sort}
        onChange={(event) => {
          const sort = parseProductSort(event.currentTarget.value);
          router.push(productsPageHref({ page: 1, sort }));
        }}
        className="h-8 cursor-pointer appearance-none field-sizing-content bg-transparent pr-6 text-right font-medium focus-visible:outline-2 focus-visible:outline-offset-4 md:h-9"
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        className="pointer-events-none absolute right-0 size-4"
      >
        <path d="m5 7.5 5 5 5-5" />
      </svg>
    </label>
  );
}
