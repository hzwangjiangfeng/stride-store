"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  name: string;
  color: string;
}

const views = ["Side", "Top", "Heel", "Sole"];

export default function ProductGallery({
  images,
  name,
  color,
}: ProductGalleryProps) {
  // 当前选中图片的数组下标
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div>
      <div className="relative aspect-4/3 bg-[#f5f5f5] md:aspect-square">
        <Image
          fill
          loading="eager"
          src={images[selectedIndex]}
          alt={`${name} in ${color}, ${views[selectedIndex]} view`}
          sizes="(min-width: 1440px) 675px, (min-width: 768px) 50vw, 100vw"
          className="object-cover mix-blend-multiply"
        />
      </div>
      {images.length > 1 && (
        <div
          role="group"
          aria-label="Product views"
          className="mt-4 flex flex-wrap justify-center gap-3"
        >
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show ${views[index]} view`}
              aria-pressed={index === selectedIndex}
              onClick={() => setSelectedIndex(index)}
              className="size-14 cursor-pointer overflow-hidden rounded-md border border-neutral-300 bg-[#f5f5f5] hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 aria-pressed:border-neutral-950 aria-pressed:ring-1 sm:size-18"
            >
              <Image
                src={image}
                alt=""
                width={72}
                height={72}
                className="object-contain mix-blend-multiply"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
