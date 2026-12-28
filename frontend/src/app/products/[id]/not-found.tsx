import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="text-sm font-bold tracking-widest text-neutral-600">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        Product not found
      </h1>
      <p className="mt-4 text-neutral-600">
        We couldn&apos;t find this shoe in our collection.
      </p>
      <Link
        href="/products"
        className="mt-8 inline-block rounded-full bg-neutral-950 px-7 py-3 font-semibold text-white hover:bg-neutral-700"
      >
        Back to shoes
      </Link>
    </main>
  );
}
