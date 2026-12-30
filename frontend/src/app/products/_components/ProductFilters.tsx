"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useState, useTransition } from "react";
import type { ProductQuery, ProductSort } from "../_lib/product";
import {
  filterGroups,
  type FilterKey,
  type Filters,
} from "../_lib/productFilters";
import { productsPageHref } from "../_lib/productLinks";
import FilterControls from "./FilterControls";
import FilterGroups from "./FilterGroups";
import SortSelect from "./SortSelect";

interface ProductFiltersProps {
  query: ProductQuery;
  total: number;
  children: React.ReactNode;
}

export default function ProductFilters({
  query,
  total,
  children,
}: ProductFiltersProps) {
  const router = useRouter();
  const [showFilters, setShowFilters] = useState(true);
  const [pending, startTransition] = useTransition();
  const [{ filters, sort }, setQuery] = useOptimistic(query);

  const selected = filterGroups.flatMap(({ key, options }) =>
    options
      .filter(({ value }) => filters[key].includes(value))
      .map(({ value, label }) => ({ key, value, label })),
  );

  function updateQuery(change: { filters: Filters } | { sort: ProductSort }) {
    const next = { filters, sort, ...change, page: 1 };
    startTransition(() => {
      setQuery(next);
      router.push(productsPageHref(next), { scroll: "sort" in change });
    });
  }

  function toggle(key: FilterKey, value: string) {
    const values = filters[key];
    const next = values.includes(value)
      ? values.filter((v) => v !== value)
      : [...values, value];
    updateQuery({ filters: { ...filters, [key]: next } });
  }

  function clearAll() {
    updateQuery({ filters: { gender: [], category: [], price: [] } });
  }

  const groups = <FilterGroups filters={filters} onToggle={toggle} />;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 md:mb-7">
        <h1 className="flex items-baseline gap-2 text-2xl font-semibold md:gap-3 md:text-3xl">
          Shoes
          <span
            aria-live="polite"
            className="text-base font-normal text-neutral-500 md:text-xl"
          >
            ({total})
          </span>
        </h1>
        <div className="flex w-full items-center justify-between gap-6 sm:w-auto">
          <FilterControls
            showFilters={showFilters}
            onToggle={() => setShowFilters(!showFilters)}
            selectedCount={selected.length}
            onClear={clearAll}
            total={total}
          >
            {groups}
          </FilterControls>
          {total > 0 && (
            <SortSelect
              value={sort}
              onChange={(sort) => updateQuery({ sort })}
            />
          )}
        </div>
      </div>
      {selected.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
          {selected.map(({ key, value, label }) => (
            <button
              key={key + value}
              type="button"
              aria-label={`Remove ${label}`}
              onClick={() => toggle(key, value)}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-300 px-3 py-1.5 hover:border-neutral-950"
            >
              {label}
              <span aria-hidden="true" className="text-lg leading-none">
                ×
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="cursor-pointer p-2 font-medium underline underline-offset-4"
          >
            Clear All
          </button>
        </div>
      )}
      <div
        className="group flex items-start gap-8 xl:gap-12"
        data-filters={showFilters ? "visible" : "hidden"}
      >
        <aside
          id="product-filters"
          aria-label="Product filters"
          className="hidden w-52 shrink-0 lg:group-data-[filters=visible]:block xl:w-60"
        >
          {groups}
        </aside>
        <div aria-busy={pending} className="min-w-0 flex-1">
          {children}
        </div>
      </div>
    </>
  );
}
