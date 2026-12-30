import {
  filterGroups,
  type FilterKey,
  type Filters,
} from "../_lib/productFilters";

interface FilterGroupsProps {
  filters: Filters;
  onToggle: (key: FilterKey, value: string) => void;
}

export default function FilterGroups({ filters, onToggle }: FilterGroupsProps) {
  return filterGroups.map(({ key, title, options }) => (
    <details
      key={key}
      open
      className="group/filter border-t border-neutral-200"
    >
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
      <div className="pb-4">
        {options.map(({ value, label }) => (
          <label
            key={value}
            className="flex min-h-10 cursor-pointer items-center gap-3 text-sm hover:text-neutral-600 lg:min-h-9 lg:text-base"
          >
            <input
              type="checkbox"
              name={key}
              value={value}
              checked={filters[key].includes(value)}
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
