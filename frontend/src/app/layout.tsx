import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shoes | STRIDE", // 默认标题
    template: "%s | STRIDE", // 子页面标题（%s） + 品牌后缀
  },
  // 默认页面描述
  description:
    "Explore STRIDE shoes for road running, trail running and everyday wear.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-950 antialiased">
        <header className="border-b border-neutral-200">
          <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-4 md:h-20 md:px-8 xl:px-14">
            <div className="flex items-center gap-1.5 text-2xl font-black italic tracking-[-0.055em] md:text-3xl">
              <svg
                aria-hidden="true"
                viewBox="0 0 40 40"
                className="size-8 fill-[#ff501a] md:size-10"
              >
                <path d="M0 25 18 5h21L26 16H15zM40 15 22 35H1l13-11h11z" />
              </svg>
              STRIDE
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-700 md:text-sm">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4 fill-none stroke-current"
                strokeWidth="1.6"
              >
                <circle cx="12" cy="12" r="10" />
                <ellipse cx="12" cy="12" rx="4.5" ry="10" />
                <path d="M2 12h20" />
              </svg>
              China
              <span className="ml-1 border-l border-neutral-300 pl-3">
                CNY ¥
              </span>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
