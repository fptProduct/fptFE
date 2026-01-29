import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";

import { RouteNames } from "@/services/app/route-names";
// import CardNotification from "@/components/common/card-notification";
import {
  NOTIFICATION_STATUS,
  NotificationStatus,
} from "@/services/notification/types";
import { NotificationAdminItem } from "@/services/notification-admin/types";
import { formatDateTime } from "@/utils/format-date-time";

import TabSuperAdmin from "./tab-super-admin";
import TabUser from "./tab-user";

export type CardType = "scheduled" | "draft" | "sent" | "model";

interface CardSuperAdminItemProps {
  card?: NotificationAdminItem;
  type: NotificationStatus;
  tab?: string;
}

const cardTypeConfig = {
  SCHEDULED: {
    icon: "/assets/calendar-icon.svg#id",
    borderColor: "#FF9D0A",
    textColor: "#FF9D0A",
    label: "Programmée",
  },
  DRAFT: {
    icon: "/assets/sheet-icon.svg#id",
    borderColor: "#C2A6FF",
    textColor: "#C2A6FF",
    label: "Brouillon",
  },
  SENT: {
    icon: "/assets/share-icon.svg#id",
    borderColor: "#10B981",
    textColor: "#10B981",
    label: "Envoyée",
  },
  MODEL: {
    icon: "/assets/sheet-icon.svg#id",
    borderColor: "#C2A6FF",
    textColor: "#C2A6FF",
    label: "Modèle",
  },
};

const CardSuperAdminItem = ({ card, type, tab }: CardSuperAdminItemProps) => {
  const config = cardTypeConfig[type];
  const navigate = useNavigate();

  const handleModifier = () => {
    const queryParams = new URLSearchParams({
      tab: tab || "news",
      notification_id: card?._id || "",
    });
    navigate(`${RouteNames.NotificationPush}?${queryParams.toString()}`);
  };

  return (
    <CardGradient className="p-3" isDark={type === NOTIFICATION_STATUS.SENT}>
      <div className="flex items-center justify-between">
        <div
          className="flex h-[24px] w-max items-center justify-center gap-x-1 rounded-full border bg-transparent px-2 py-1"
          style={{ borderColor: config.borderColor, color: config.textColor }}
        >
          <AppIcon src={config.icon} width={16} height={16} />
          <span
            className="text-xs font-medium"
            style={{ color: config.textColor }}
          >
            {config.label}
          </span>
        </div>

        <p className="text-xs font-medium text-lavenderGray">
          {card?.sendAt
            ? `${type === NOTIFICATION_STATUS.SENT ? "Envoyée le" : "Programmée le"} ${formatDateTime(card?.sendAt)} `
            : ""}
        </p>
      </div>
      <div className="mt-[6px]">
        <h4 className="break-words text-lg font-semibold">{card?.title}</h4>
        <p className="break-words text-sm font-medium text-lavenderGray">
          {card?.description}
        </p>
      </div>

      <div
        className="mt-[10px] flex cursor-pointer items-center justify-end gap-[2px]"
        onClick={() => {
          navigator.clipboard.writeText(card?.notificationId || "");
          toast.success("ID copié");
        }}
      >
        <span className="text-xs font-medium text-lavenderGray">
          {card?.notificationId}
        </span>
        <img src="/assets/list-icon.svg#id" width={12} height={12} />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        {card?.receiveTypes.map((type) => (
          <TabSuperAdmin key={type} type={type} />
        ))}
        {/* <TabSuperAdmin type="popup" /> */}
        <TabUser quantity={card?.totalSent || card?.sentCount || 0} />
      </div>

      {type !== NOTIFICATION_STATUS.SENT && (
        <CommonButton
          variant="secondary"
          className="mt-3 w-full"
          classNameContent="gap-1"
          onClick={handleModifier}
        >
          <AppIcon src="/assets/edit-icon.svg#id" width={18} height={18} />
          <span className="text-base font-normal">Modifier</span>
        </CommonButton>
      )}
    </CardGradient>
  );
};

export default CardSuperAdminItem;
