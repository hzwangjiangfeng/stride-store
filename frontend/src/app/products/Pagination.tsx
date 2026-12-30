import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function productsPageHref(page: number) {
  return page <= 1 ? "/products" : `/products?page=${page}`;
}

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  // 总页数小于等于 1 时隐藏分页组件
  if (totalPages <= 1) return null;

  function pageControl(direction: "Previous" | "Next") {
    const previous = direction === "Previous";
    // 用户点击控件后将要前往的页码
    const page = currentPage + (previous ? -1 : 1);
    const content = (
      <>
        {/* 箭头 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={previous ? "size-5" : "order-last size-5 rotate-180"}
        >
          <path d="m12.5 4-6 6 6 6" />
        </svg>
        {/* 移动端隐藏 Previous、Next 文字 */}
        <span className="sr-only sm:not-sr-only">{direction}</span>
      </>
    );

    // 第一页禁用 Previous，最后一页禁用 Next
    if (page < 1 || page > totalPages) {
      return (
        <span
          role="link"
          aria-disabled="true"
          className="flex size-10 items-center justify-center gap-1 text-neutral-400 sm:w-auto"
        >
          {content}
        </span>
      );
    }

    return (
      <Link
        href={productsPageHref(page)}
        className="flex size-10 items-center justify-center gap-1 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
      >
        {content}
      </Link>
    );
  }

  return (
    <nav
      aria-label="Product pages"
      className="mt-10 flex items-center justify-center gap-1 border-t border-neutral-200 pt-6 text-sm font-medium sm:gap-5"
    >
      {pageControl("Previous")}
      <div className="flex gap-1">
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          return (
            <Link
              key={page}
              href={productsPageHref(page)}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
              className="grid size-9 place-items-center rounded-full hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:bg-neutral-950 aria-[current=page]:text-white sm:size-11"
            >
              {page}
            </Link>
          );
        })}
      </div>
      {pageControl("Next")}
    </nav>
  );
}
