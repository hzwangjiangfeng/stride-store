"use client";

import Link from "next/link";

export default function ProductError({ retry }: { retry: () => void }) {
  return (
    <main className="mx-auto max-w-lg px-4 py-24 text-center">
      <span
        aria-hidden="true"
        className="mx-auto grid size-10 place-items-center rounded-full border-2 border-[#ff501a] text-xl font-bold"
      >
        !
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">
        We couldn&apos;t load this product
      </h1>
      <p role="alert" className="mt-4 text-neutral-600">
        Try again or go back to browse other shoes.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={retry}
          className="cursor-pointer rounded-full bg-neutral-950 px-7 py-3 font-semibold text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Try again
        </button>
        <Link
          href="/products"
          className="text-sm font-semibold underline underline-offset-4 hover:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Back to shoes
        </Link>
      </div>
    </main>
  );
}
