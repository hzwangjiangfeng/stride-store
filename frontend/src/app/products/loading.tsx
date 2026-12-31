import { PRODUCTS_PAGE_SIZE } from "./_lib/constants.mjs";
import { filterGroups } from "./_lib/productFilters";

export default function Loading() {
  return (
    <main className="mx-auto max-w-[1680px] px-4 pt-7 pb-16 md:px-8 md:pt-10 xl:px-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 md:mb-7">
        <h1 className="text-2xl font-semibold md:text-3xl">Shoes</h1>
        <div
          aria-hidden="true"
          className="flex h-10 w-full items-center justify-between gap-6 motion-safe:animate-pulse sm:w-auto lg:h-9"
        >
          <div className="h-4 w-24 rounded bg-neutral-200" />
          <div className="h-4 w-32 rounded bg-neutral-200" />
        </div>
      </div>
      <span role="status" className="sr-only">
        Loading products…
      </span>
      <div
        aria-hidden="true"
        className="flex gap-8 motion-safe:animate-pulse xl:gap-12"
      >
        <div className="hidden w-52 shrink-0 lg:block xl:w-60">
          {filterGroups.map(({ key, options }) => (
            <div key={key} className="border-t border-neutral-200 pb-4">
              <div className="my-5 h-4 w-20 rounded bg-neutral-200" />
              {options.map(({ value }) => (
                <div key={value} className="flex h-9 items-center">
                  <div className="h-4 w-3/5 rounded bg-neutral-100" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <ul className="grid min-w-0 flex-1 grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-11">
          {Array.from({ length: PRODUCTS_PAGE_SIZE }, (_, index) => (
            <li key={index}>
              <div className="aspect-square bg-neutral-100" />
              <div className="mt-4 h-4 w-3/5 rounded bg-neutral-200 md:mt-5 md:h-5" />
              <div className="mt-3 h-3 w-4/5 rounded bg-neutral-100" />
              <div className="mt-2 h-3 w-2/5 rounded bg-neutral-100" />
              <div className="mt-4 mb-0.5 h-3.5 w-14 rounded bg-neutral-200 md:mt-5 md:mb-1.5 md:h-4" />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
