interface FilterToggleProps {
  expanded: boolean;
  onToggle: () => void;
  className: string;
}

export default function FilterToggle({
  expanded,
  onToggle,
  className,
}: FilterToggleProps) {
  return (
    // 筛选开关：点击后通知父组件展开或收起筛选面板
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls="product-filters"
      onClick={onToggle}
      className={`${className} cursor-pointer items-center gap-2 text-sm hover:text-neutral-600 md:text-base`}
    >
      {/* 按钮文案：根据面板当前状态提示下一步操作 */}
      {expanded ? "Hide Filters" : "Show Filters"}

      {/* 筛选图标：仅作装饰，屏幕阅读器只需读取按钮文案 */}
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
    </button>
  );
}
