import { PRODUCTS_PAGE_SIZE } from "./_lib/constants.mjs";

export default function Loading() {
  return (
    <main className="mx-auto max-w-[1680px] px-4 pt-7 pb-16 md:px-8 md:pt-10 xl:px-14">
      <h1 className="mb-5 text-2xl font-semibold md:mb-7 md:text-3xl">Shoes</h1>
      <span role="status" className="sr-only">
        Loading products…
      </span>
      <ul
        aria-hidden="true"
        className="grid grid-cols-2 gap-x-3 gap-y-8 motion-safe:animate-pulse md:grid-cols-3 md:gap-x-5 md:gap-y-11 lg:grid-cols-4"
      >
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
    </main>
  );
}
