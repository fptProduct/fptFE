import { cn } from "@/lib/utils";
import { TransactionType } from "@/services/transaction/types";

interface HistoricalProps {
  name: string;
  daytime: string;
  price: string;
  type: TransactionType;
}
const Historical = ({ name, daytime, price, type }: HistoricalProps) => {
  return (
    <div className="card-border-2 card-border-5 flex items-center justify-between rounded-xl px-4 py-3">
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs font-medium text-lavenderGray">{daytime}</p>
      </div>
      <div
        className={cn(
          "card-border-2 rounded-xl px-3 py-2",
          type === "COMMISSION" ? "card-border-6" : "border border-red-600",
        )}
      >
        <p
          className={cn(
            "text-sm font-medium text-Green",
            type === "COMMISSION" ? "text-Green" : "text-red-600",
          )}
        >
          {type === "WITHDRAW" && "-"} {price}€
        </p>
      </div>
    </div>
  );
};

export default Historical;
