import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type ClientPaymentItemType = "inprogress" | "history";

interface ClientPaymentItemProps {
  avatar: string;
  name: string;
  birthday: string;
  code: string;
  packagePayment: string;
  price: string;
  type: ClientPaymentItemType;
}

const ClientPaymentItem = ({
  avatar,
  name,
  birthday,
  code,
  packagePayment,
  price,
  type,
}: ClientPaymentItemProps) => {
  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  return (
    <div className="card-border-2 flex items-center justify-between rounded-[18px] px-4 py-3 text-white">
      {/* Left: Avatar + Info */}
      <div className="flex items-center gap-3">
        <Avatar className="size-9">
          <AvatarImage src={avatar} alt={name || "User"} />
          <AvatarFallback className="bg-electricPurple text-lg font-medium text-black">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs font-medium text-lavenderGray">{birthday}</p>
          <div className="flex items-center gap-1 text-xs text-lavenderGray">
            <span>{code}</span>
            <img src="/assets/save-icon.svg" alt="copy" className="size-3" />
          </div>
        </div>
      </div>
      {/* Mid: Payment Package*/}
      <div className="card-border-2 card-border-5 rounded-xl">
        <p>{packagePayment}</p>
      </div>
      {/* Right: Price */}
      <div
        className={
          type === "inprogress"
            ? "text-orange rounded-full border-2 border-[#FF9D0A] px-2 py-1 text-sm font-medium"
            : "border-green text-green rounded-full border-2 px-2 py-1 text-sm font-medium"
        }
      >
        {price}
      </div>
    </div>
  );
};

export default ClientPaymentItem;
