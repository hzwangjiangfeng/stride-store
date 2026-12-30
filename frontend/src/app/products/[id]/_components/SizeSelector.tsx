import type { SKU } from "../../_lib/product";

interface SizeSelectorProps {
  skus: SKU[];
  selectedSkuId: string | null;
  onChange: (skuId: string) => void;
}

export default function SizeSelector({
  skus,
  selectedSkuId,
  onChange,
}: SizeSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-3 w-full font-semibold">
        Select Size
        <span className="float-right text-sm font-normal text-neutral-600">
          EU
        </span>
      </legend>
      <div className="grid grid-cols-4 gap-2">
        {skus.map((sku) => (
          <label key={sku.id}>
            <input
              type="radio"
              name="size"
              value={sku.id}
              checked={selectedSkuId === sku.id}
              disabled={sku.stock === 0}
              onChange={() => onChange(sku.id)}
              className="peer sr-only"
            />
            <span className="flex h-12 cursor-pointer items-center justify-center rounded-md border border-neutral-300 text-sm font-medium peer-enabled:hover:border-neutral-950 peer-checked:border-neutral-950 peer-checked:bg-neutral-950 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-neutral-950 peer-disabled:cursor-not-allowed peer-disabled:border-neutral-200 peer-disabled:bg-neutral-50 peer-disabled:text-neutral-400 peer-disabled:line-through">
              {sku.size}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
