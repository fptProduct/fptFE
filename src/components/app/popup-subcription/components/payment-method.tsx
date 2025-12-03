import React from "react";

import Carte from "@/assets/carte-icon.svg";
import CartePurple from "@/assets/carte-purple.svg";
import Sepa from "@/assets/sepa-icon.svg";
import { cn } from "@/lib/utils";

interface PaymentMethodProps {
  method: "carte" | "sepa";
  setMethod: (m: "carte" | "sepa") => void;
  children: {
    carte: React.ReactNode;
    sepa: React.ReactNode;
  };
}

const PaymentMethod = ({ method, setMethod, children }: PaymentMethodProps) => {
  return (
    <div>
      {/* Payment Method Toggle */}
      <div className="mb-6 flex gap-[6px]">
        {/* Carte Button */}
        <button
          type="button"
          className={cn(
            "w-20 rounded-xl p-3 text-start text-xs font-medium transition-all",
            method === "carte"
              ? "border border-electricPurple bg-deepPurple text-electricPurple"
              : "border border-darkLavenderGrey bg-deepPurple text-lavenderGray hover:text-white",
          )}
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
          type="button"
          className={cn(
            "w-20 rounded-xl p-3 text-start text-xs font-medium transition-all",
            method === "sepa"
              ? "border border-electricPurple bg-deepPurple text-electricPurple"
              : "border border-darkLavenderGrey bg-deepPurple text-lavenderGray hover:text-white",
          )}
          onClick={() => setMethod("sepa")}
        >
          <img src={Sepa} alt="sepa-icon" className="mb-1" />
          SEPA
        </button>
      </div>

      {/* Keep both forms mounted — hide inactive one */}
      <div className="relative">
        <div className={cn(method !== "carte" && "hidden")}>
          {children.carte}
        </div>
        <div className={cn(method !== "sepa" && "hidden")}>{children.sepa}</div>
      </div>
    </div>
  );
};

export default PaymentMethod;
