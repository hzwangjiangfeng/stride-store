import Image from "next/image";
import Link from "next/link";
import type { Colorway, ProductQuery } from "../../_lib/product";
import { productsPageHref } from "../../_lib/productLinks";

interface ColorwaySelectorProps {
  colorways: Colorway[];
  currentProductId: string;
  source: ProductQuery;
}

export default function ColorwaySelector({
  colorways,
  currentProductId,
  source,
}: ColorwaySelectorProps) {
  if (colorways.length < 2) return null;

  return (
    <nav aria-label="Color options" className="mt-3 flex flex-wrap gap-3">
      {colorways.map(({ id, color, image }) => (
        <Link
          key={id}
          href={productsPageHref(source, id)}
          scroll={false}
          aria-current={id === currentProductId ? "page" : undefined}
          className="overflow-hidden rounded-md border border-neutral-300 bg-[#f5f5f5] hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=page]:border-neutral-950 aria-[current=page]:ring-1"
        >
          <Image
            src={image}
            alt={color}
            width={72}
            height={72}
            className="size-18 object-contain mix-blend-multiply"
          />
        </Link>
      ))}
    </nav>
  );
}
