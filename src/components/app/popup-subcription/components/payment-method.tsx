import React from "react";

import Carte from "@/assets/carte-icon.svg";
import CartePurple from "@/assets/carte-purple.svg";
import Sepa from "@/assets/sepa-icon.svg";

interface PaymentMethodProps {
  method: "carte" | "sepa";
  setMethod: (m: "carte" | "sepa") => void;
  children: React.ReactNode;
}

const PaymentMethod = ({ method, setMethod, children }: PaymentMethodProps) => {
  return (
    <div>
      {/* Payment Method Toggle */}
      <div className="mb-6 flex gap-[6px]">
        {/* Carte Button */}
        <button
          className={`w-20 rounded-xl p-3 text-start text-xs font-medium transition-all ${
            method === "carte"
              ? "border-[1.5px] border-[#8D3BFF] bg-[#2f2b35] text-[#8D3BFF]"
              : "border-[1.5px] border-[#FFFFFF1A] bg-[#2f2b35] text-lavenderGray"
          }`}
          onClick={() => setMethod("carte")}
        >
          <img
            src={method === "carte" ? CartePurple : Carte}
            className="mb-1"
            alt="carte-icon"
          />
          Carte
        </button>

        {/* SEPA Button */}
        <button
          className={`w-20 rounded-xl p-3 text-start text-xs font-medium transition-all ${
            method === "sepa"
              ? "border-[1.5px] border-[#8D3BFF] bg-[#2f2b35] text-[#8D3BFF]"
              : "border-[1.5px] border-[#FFFFFF1A] bg-[#2f2b35] text-lavenderGray"
          }`}
          onClick={() => setMethod("sepa")}
        >
          <img src={Sepa} alt="sepa-icon" className="mb-1" />
          SEPA
        </button>
      </div>
      {children}
    </div>
  );
};

export default PaymentMethod;
