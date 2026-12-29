"use client";

import { useState } from "react";
import type { SKU } from "../../product";
import QuantitySelector from "./QuantitySelector";
import SizeSelector from "./SizeSelector";

export default function ProductOptions({ skus }: { skus: SKU[] }) {
  // Selected SKU
  const [selectedSkuId, setSelectedSkuId] = useState<string | null>(null);
  // Stock for the selected SKU
  const stock = skus.find((sku) => sku.id === selectedSkuId)?.stock;
  // Current quantity
  const [quantity, setQuantity] = useState(1);

  // Select a SKU
  function handleSizeChange(skuId: string) {
    setSelectedSkuId(skuId);
    setQuantity(1);
  }

  function handleIncrease() {
    if (stock === undefined) return;
    setQuantity((prev) => Math.min(prev + 1, stock));
  }

  function handleDecrease() {
    setQuantity((prev) => Math.max(prev - 1, 1));
  }

  return (
    <div className="mb-6 space-y-6 border-b border-neutral-200 pb-6 lg:mb-8 lg:space-y-8 lg:pb-8">
      <SizeSelector
        skus={skus}
        selectedSkuId={selectedSkuId}
        onChange={handleSizeChange}
      />
      <QuantitySelector
        quantity={quantity}
        stock={stock}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
      />
    </div>
  );
}
