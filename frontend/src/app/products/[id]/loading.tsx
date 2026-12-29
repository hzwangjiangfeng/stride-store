export default function Loading() {
  return (
    <main className="mx-auto max-w-360 px-4 pb-16 md:px-8 xl:px-14">
      <span role="status" className="sr-only">
        Loading product details…
      </span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="flex h-15 items-center gap-3 md:h-21">
          <div className="h-4 w-10 rounded bg-neutral-200" />
          <div className="h-4 w-32 rounded bg-neutral-200" />
        </div>

        <div className="grid items-center gap-7 md:grid-cols-[1.2fr_1fr] md:gap-10 lg:gap-16 xl:gap-24">
          <div className="aspect-4/3 bg-neutral-100 md:aspect-square" />
          <div className="max-w-lg">
            <div className="h-4 w-2/5 rounded bg-neutral-200" />
            <div className="mt-3 h-9 w-4/5 rounded bg-neutral-200 lg:h-10 xl:h-12" />
            <div className="mt-4 h-7 w-20 rounded bg-neutral-200 lg:h-8" />

            <div className="my-6 flex justify-between border-y border-neutral-200 py-5 lg:my-8">
              <div className="h-5 w-12 rounded bg-neutral-200 lg:h-6" />
              <div className="h-5 w-2/5 rounded bg-neutral-200 lg:h-6" />
            </div>

            <div className="mb-3 h-6 w-24 rounded bg-neutral-200" />
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 8 }, (_, index) => (
                <div key={index} className="h-12 rounded-md bg-neutral-100" />
              ))}
            </div>

            <div className="my-6 border-b border-neutral-200 pb-6 lg:my-8 lg:pb-8">
              <div className="mb-3 h-6 w-20 rounded bg-neutral-200" />
              <div className="box-content h-12 w-36 rounded-md border border-neutral-100 bg-neutral-100" />
            </div>

            <div className="h-6 w-32 rounded bg-neutral-200 lg:h-7" />
            <div className="mt-2 space-y-3 py-1.5">
              <div className="h-4 rounded bg-neutral-100" />
              <div className="h-4 rounded bg-neutral-100" />
              <div className="h-4 rounded bg-neutral-100 lg:hidden" />
              <div className="hidden h-4 rounded bg-neutral-100 md:max-lg:block" />
              <div className="h-4 w-2/3 rounded bg-neutral-100" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
