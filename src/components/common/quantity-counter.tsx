import { useState } from "react";

interface QuantityCounterProps {
  value?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
}

const QuantityCounter = ({
  value,
  onChange,
  min = 1,
  max = 999,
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
      <button onClick={decrease} className="text-lavenderGray">
        -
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
        className="no-arrow w-10 border-none bg-transparent text-center outline-none"
        min={min}
        max={max}
      />
      <button onClick={increase} className="text-lavenderGray">
        +
      </button>
    </div>
  );
};

export default QuantityCounter;
