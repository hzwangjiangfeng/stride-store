interface QuantitySelectorProps {
  quantity: number;
  stock: number | undefined;
  onIncrease: () => void;
  onDecrease: () => void;
}

const buttonClassName =
  "size-12 cursor-pointer rounded-md text-xl hover:enabled:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-neutral-300";

export default function QuantitySelector({
  quantity,
  stock,
  onIncrease,
  onDecrease,
}: QuantitySelectorProps) {
  const canIncrease = stock !== undefined && quantity < stock;
  const canDecrease = stock !== undefined && quantity > 1;

  return (
    <fieldset>
      <legend className="mb-3 font-semibold">Quantity</legend>
      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-md border border-neutral-300">
          <button
            type="button"
            aria-label="Decrease quantity"
            className={buttonClassName}
            disabled={!canDecrease}
            onClick={onDecrease}
          >
            −
          </button>
          <output
            aria-label="Quantity"
            className="w-12 text-center font-medium tabular-nums"
          >
            {quantity}
          </output>
          <button
            type="button"
            aria-label="Increase quantity"
            className={buttonClassName}
            disabled={!canIncrease}
            onClick={onIncrease}
          >
            +
          </button>
        </div>
        {stock !== undefined && (
          <span className="text-sm text-neutral-600">{stock} in stock</span>
        )}
      </div>
    </fieldset>
  );
}
