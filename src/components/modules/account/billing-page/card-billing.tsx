import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import CardAccount from "@/components/common/card-account";
import ModifyButton from "@/components/common/modify-button";

import { RouteNames } from "@/services/app/route-names";

interface CardBillingProps {
  type?: "modify" | "see";
  title: string;
  desc: string;
  icon: string;
}

const CardBilling = ({
  type = "modify",
  title,
  desc,
  icon,
}: CardBillingProps) => {
  const navigate = useNavigate();
  return (
    <CardAccount className="items-center justify-between">
      <div className="flex items-center gap-2 text-lavenderGray">
        <AppIcon src={icon} width={18} height={18} />
        <div className="">
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="text-xs font-medium text-lavenderGray">{desc}</p>
        </div>
      </div>
      <ModifyButton
        title={type === "modify" ? "Modifier" : "Voir"}
        className="w-max p-2"
        onModify={() => navigate(RouteNames.Invoices)}
      />
    </CardAccount>
  );
};

export default CardBilling;
