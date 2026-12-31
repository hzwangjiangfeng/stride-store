import type { ProductSort } from "../_lib/product";
import { parseProductSort } from "../_lib/productLinks";

interface SortSelectProps {
  value: ProductSort;
  onChange: (sort: ProductSort) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="relative flex items-center gap-2 text-sm md:text-base">
      {/* 排序标签：小屏幕上仅供屏幕阅读器读取 */}
      <span className="sr-only text-neutral-500 sm:not-sr-only">Sort By</span>

      {/* 排序下拉框：将用户选择的排序方式回调父组件函数 */}
      <select
        value={value}
        onChange={(event) =>
          onChange(parseProductSort(event.currentTarget.value))
        }
        className="h-8 cursor-pointer appearance-none field-sizing-content bg-transparent pr-6 text-right font-medium focus-visible:outline-2 focus-visible:outline-offset-4 md:h-9"
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>

      {/* 下拉箭头 */}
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
