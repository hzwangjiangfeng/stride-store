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
import FilterGroups from "./FilterGroups";
import FilterToggle from "./FilterToggle";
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
  const [pending, startTransition] = useTransition();
  // 乐观查询条件
  const [optimisticQuery, setOptimisticQuery] = useOptimistic(query);
  // 是否显示筛选栏
  const [showFilters, setShowFilters] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  // 生成页面顶部的已选筛选标签
  const selected = filterGroups.flatMap(({ key, options }) =>
    options
      .filter(({ value }) => optimisticQuery.filters[key].includes(value))
      .map(({ value, label }) => ({ key, value, label })),
  );

  /* 更新查询条件和 URL */
  function updateQuery(change: { filters: Filters } | { sort: ProductSort }) {
    // 新查询状态
    const next = { ...optimisticQuery, ...change, page: 1 };
    startTransition(() => {
      // 立即临时乐观更新成最新的查询状态
      setOptimisticQuery(next);
      // "sort" in change 判断对象里有没有这个名字的属性。scroll = true 代表回到顶部；scroll = false 代表停在当前位置
      router.push(productsPageHref(next), { scroll: "sort" in change });
    });
  }

  /* 添加或删除筛选条件 */
  function toggle(key: FilterKey, value: string) {
    // 获取当前分组的选中值
    const values = optimisticQuery.filters[key];
    // 如果已经选中，就删除；如果尚未选中，就添加
    const next = values.includes(value)
      ? values.filter((v) => v !== value)
      : [...values, value];
    // 构造新的 Filters 对象并传入 updateQuery
    updateQuery({ filters: { ...optimisticQuery.filters, [key]: next } });
  }

  /* 清除全部筛选条件 */
  function clearAll() {
    updateQuery({ filters: { gender: [], category: [], price: [] } });
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 md:mb-7">
        {/* 页面标题和商品总数 */}
        <h1 className="flex items-baseline gap-2 text-2xl font-semibold md:gap-3 md:text-3xl">
          Shoes
          <span
            aria-live="polite"
            className="text-base font-normal text-neutral-500 md:text-xl"
          >
            ({total})
          </span>
        </h1>
        {/* 筛选按钮和排序选项 */}
        <div className="flex w-full items-center justify-between gap-6 sm:w-auto">
          <FilterToggle
            className="hidden lg:flex"
            expanded={showFilters}
            onToggle={() => setShowFilters(!showFilters)}
          />
          <FilterToggle
            className="flex h-10 lg:hidden"
            expanded={showMobileFilters}
            onToggle={() => setShowMobileFilters(!showMobileFilters)}
          />
          {total > 0 && (
            <SortSelect
              value={optimisticQuery.sort}
              onChange={(sort) => updateQuery({ sort })}
            />
          )}
        </div>
      </div>

      {/* 页面顶部的已选的筛选标签 */}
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
          {/* 清空所有筛选条件 */}
          <button
            type="button"
            onClick={clearAll}
            className="cursor-pointer p-2 font-medium underline underline-offset-4"
          >
            Clear All
          </button>
        </div>
      )}

      {/* 商品列表主体 */}
      <div
        className="group lg:flex lg:items-start lg:gap-8 xl:gap-12"
        data-filters={showFilters ? "visible" : "hidden"}
      >
        {/* 筛选栏：桌面端显示在左侧，移动端在商品列表上方展开 */}
        <aside
          id="product-filters"
          aria-label="Product filters"
          className={`mb-5 hidden lg:mb-0 lg:w-52 lg:shrink-0 lg:group-data-[filters=visible]:block xl:w-60 ${showMobileFilters ? "max-lg:block" : ""}`}
        >
          <FilterGroups filters={optimisticQuery.filters} onToggle={toggle} />
        </aside>

        {/* 由 page.tsx 传入的商品卡片和分页 */}
        <div aria-busy={pending} className="min-w-0 flex-1">
          {children}
        </div>
      </div>
    </>
  );
}
