import { useState } from "react";

import AppIcon from "../app/app-icon";

interface QuantityCounterProps {
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
}

const QuantityCounter = ({
  value,
  onChange,
  min = 1,
  max = 999,
  disabled = false,
}: QuantityCounterProps) => {
  const [internalQuantity, setInternalQuantity] = useState(1);

  const quantity = value !== undefined ? value : internalQuantity;
  const setQuantity = onChange || setInternalQuantity;

  const increase = () => {
    const newValue = Math.min(quantity + 1, max);
    setQuantity(newValue);
  };

  const decrease = () => {
    const newValue = Math.max(quantity - 1, min);
    setQuantity(newValue);
  };

  return (
    <div className="background-quantity card-border-5 flex items-center justify-between rounded-xl px-3 py-2">
      <button
        onClick={decrease}
        disabled={disabled}
        className="text-lavenderGray disabled:cursor-not-allowed disabled:opacity-50"
      >
        <AppIcon src="/assets/minus-icon.svg" width={14} height={14} />
      </button>

      <input
        type="number"
        value={quantity}
        onChange={(e) => {
          const newValue = Math.max(
            min,
            Math.min(max, Number(e.target.value) || min),
          );
          setQuantity(newValue);
        }}
        className="no-arrow w-[46px] border-none bg-transparent text-center outline-none disabled:cursor-not-allowed disabled:opacity-50"
        min={min}
        max={max}
        disabled={disabled}
      />
      <button
        onClick={increase}
        disabled={disabled}
        className="text-lavenderGray disabled:cursor-not-allowed disabled:opacity-50"
      >
        <AppIcon src="/assets/plus-gray-icon.svg" width={14} height={14} />
      </button>
    </div>
  );
};

export default QuantityCounter;
