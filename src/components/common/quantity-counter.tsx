import { useState } from "react";

const QuantityCounter = () => {
  const [quantity, setQuantity] = useState(1);

  const increase = () => setQuantity(quantity + 1);
  const decrease = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  return (
    <div className="background-quantity card-border-5 flex items-center justify-between rounded-xl px-3 py-2">
      <button onClick={decrease} className="text-lavenderGray">
        -
      </button>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="no-arrow w-10 border-none bg-transparent text-center outline-none"
      />
      <button onClick={increase} className="text-lavenderGray">
        +
      </button>
    </div>
  );
};

export default QuantityCounter;
