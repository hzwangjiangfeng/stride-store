import {
  filterGroups,
  type FilterKey,
  type Filters,
} from "../_lib/productFilters";

interface FilterGroupsProps {
  filters: Filters; // 当前选中的筛选条件
  onToggle: (key: FilterKey, value: string) => void; // 用户点击复选框时回调的函数
}

/* 渲染筛选复选框 */
export default function FilterGroups({ filters, onToggle }: FilterGroupsProps) {
  return filterGroups.map(({ key, title, options }) => (
    /* 整个折叠面板的容器 */
    <details
      key={key}
      open // 默认展开
      className="group/filter border-t border-neutral-200"
    >
      {/* 始终可见的标题，点击它切换展开状态。应放在 <details> 的第一个位置 */}
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="size-4 group-open/filter:rotate-180"
        >
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </summary>
      {/* 每个分组的选项：展开时才显示 */}
      <div className="grid grid-cols-2 gap-x-2 pb-4 sm:grid-cols-3 lg:block">
        {options.map(({ value, label }) => (
          <label
            key={value}
            className="flex min-h-10 cursor-pointer items-center gap-3 text-sm hover:text-neutral-600 lg:min-h-9 lg:text-base"
          >
            <input
              type="checkbox"
              name={key}
              value={value}
              checked={filters[key].includes(value)} // 当前选中的筛选条件中包含该项，则为 true，否则为 false
              onChange={() => onToggle(key, value)}
              className="size-4 cursor-pointer accent-neutral-950"
            />
            {label}
          </label>
        ))}
      </div>
    </details>
  ));
}
