import { useRef } from "react";

interface FilterControlsProps {
  showFilters: boolean;
  onToggle: () => void;
  selectedCount: number;
  onClear: () => void;
  total: number;
  children: React.ReactNode;
}

const filterIcon = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className="size-5"
  >
    <path d="M2 7h4m5 0h11M2 17h11m5 0h4" />
    <circle cx="8.5" cy="7" r="2.5" />
    <circle cx="15.5" cy="17" r="2.5" />
  </svg>
);

export default function FilterControls({
  showFilters,
  onToggle,
  selectedCount,
  onClear,
  total,
  children,
}: FilterControlsProps) {
  const drawer = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-expanded={showFilters}
        aria-controls="product-filters"
        onClick={onToggle}
        className="hidden cursor-pointer items-center gap-2 hover:text-neutral-600 lg:flex"
      >
        {showFilters ? "Hide Filters" : "Show Filters"}
        {filterIcon}
      </button>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => drawer.current?.showModal()}
        className="flex h-10 cursor-pointer items-center gap-2 text-sm font-medium md:text-base lg:hidden"
      >
        {filterIcon}
        Filters{selectedCount > 0 && ` (${selectedCount})`}
      </button>
      <dialog
        ref={drawer}
        aria-labelledby="filter-title"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-sm bg-white text-neutral-950 backdrop:bg-black/40 [body:has(&[open])]:overflow-hidden"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form method="dialog" className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-3">
            <h2 id="filter-title" className="text-xl font-semibold">
              Filters
            </h2>
            <button
              type="submit"
              aria-label="Close filters"
              className="size-10 cursor-pointer text-3xl"
            >
              ×
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-5">
            {children}
          </div>
          <div className="flex items-center gap-5 border-t border-neutral-200 p-5 text-sm font-medium">
            <button
              type="button"
              onClick={onClear}
              disabled={selectedCount === 0}
              className="cursor-pointer underline underline-offset-4 disabled:text-neutral-400"
            >
              Clear All
            </button>
            <button
              type="submit"
              className="h-12 flex-1 cursor-pointer rounded-full bg-neutral-950 text-white"
            >
              Show Results ({total})
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
