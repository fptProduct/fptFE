import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";
import CloseButton from "@/components/common/close-button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// import CardNotification from "@/components/common/card-notification";
import { RouteNames } from "@/services/app/route-names";
import {
  NOTIFICATION_STATUS,
  NotificationItem,
  NotificationStatus,
  NotificationTemplateItem,
} from "@/services/notification/types";
import { formatDateTime } from "@/utils/format-date-time";

import Statistic from "./statistic";
import Tag from "./tag";

export type CardType = "scheduled" | "draft" | "sent" | "model";

interface CardItemProps {
  card?: NotificationItem;
  cardTemplate?: NotificationTemplateItem;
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

const CardItem = ({ card, cardTemplate, type, tab }: CardItemProps) => {
  const config = cardTypeConfig[type];
  const navigate = useNavigate();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const handleModifier = (typeModifier: string) => () => {
    if (typeModifier === "push") {
      const queryParams = new URLSearchParams({
        tab: tab || "notification",
        notification_id: card?._id || "",
      });
      navigate(`${RouteNames.NotificationPush}?${queryParams.toString()}`);
    } else {
      const queryParams = new URLSearchParams({
        tab: tab || "model",
        notification_template_id: cardTemplate?._id || "",
      });
      navigate(`${RouteNames.NotificationModel}?${queryParams.toString()}`);
    }
  };

  const handleUseTemplate = () => {
    const queryParams = new URLSearchParams({
      tab: "notification",
      notification_template_id: cardTemplate?._id || "",
    });
    navigate(`${RouteNames.NotificationPush}?${queryParams.toString()}`);
  };

  const glowaves = card?.glowaves ?? cardTemplate?.glowaves ?? [];

  const glowaveNames = glowaves.map((g) => g.name);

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
        <h4 className="break-words text-lg font-semibold">
          {card?.title || cardTemplate?.title}
        </h4>
        <p className="break-words text-sm font-medium text-lavenderGray">
          {card?.description || cardTemplate?.description}
        </p>
      </div>

      <div
        className="mt-[10px] flex cursor-pointer items-center justify-end gap-[2px]"
        onClick={() => {
          navigator.clipboard.writeText(
            card?.notificationId || cardTemplate?.notificationTemplateId || "",
          );
          toast.success("ID copié");
        }}
      >
        <span className="text-xs font-medium text-lavenderGray">
          {card?.notificationId || cardTemplate?.notificationTemplateId}
        </span>
        <img src="/assets/list-icon.svg#id" width={12} height={12} />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger asChild>
            <div className="cursor-pointer">
              <Tag
                quantity={
                  card?.glowaves.length || cardTemplate?.glowaves.length || 0
                }
              />
            </div>
          </PopoverTrigger>
          <PopoverContent
            className="background-calendar card-border-3 filter-blur w-[232px] rounded-xl p-3 text-white"
            align="start"
            side="bottom"
            sideOffset={4}
          >
            <div className="flex items-center justify-between">
              <p className="text-base font-medium">GloWave Profile rattaché</p>
              <CloseButton
                onClose={() => setIsPopoverOpen(false)}
                className="bg-[#FFFFFF1F]"
              />
            </div>

            <div className="mt-3 max-h-[400px] overflow-y-auto scrollbar-hide">
              {glowaveNames.length > 0 ? (
                <ul className="flex flex-col gap-2">
                  {glowaveNames.map((name, index) => (
                    <li
                      key={index}
                      className="rounded-md p-[6px] text-sm font-medium text-lavenderGray hover:bg-lavenderGray/10"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm font-medium text-lavenderGray">
                  Aucune GloWave Profile
                </p>
              )}
            </div>
          </PopoverContent>
        </Popover>
        <div className="text-lavenderGray">
          {type !== NOTIFICATION_STATUS.MODEL && (
            <Statistic
              icon="/assets/user-icon.svg#id"
              quantity={card?.totalSent || 0}
              unit="abonnés"
            />
          )}
        </div>
        {type == NOTIFICATION_STATUS.SENT && (
          <>
            {/* <Statistic
              icon="/assets/arrow-icon.svg#id"
              quantity={card?.totalFollowers || 0}
              unit="envois"
            /> */}
            <Statistic
              icon="/assets/eye-icon.svg#id"
              quantity={card?.totalClicked || 0}
              unit="clics"
            />
          </>
        )}
      </div>

      {type !== NOTIFICATION_STATUS.SENT &&
        type !== NOTIFICATION_STATUS.MODEL && (
          <CommonButton
            variant="secondary"
            className="mt-3 w-full"
            classNameContent="gap-1"
            onClick={handleModifier("push")}
          >
            <AppIcon src="/assets/edit-icon.svg#id" width={18} height={18} />
            <span className="text-base font-normal">Modifier</span>
          </CommonButton>
        )}

      {type === NOTIFICATION_STATUS.MODEL && (
        <div className="mt-3 flex flex-col gap-3 md:flex-row">
          <CommonButton
            variant="quaternary"
            onClick={handleModifier("model")}
            className="flex-1"
            classNameContent="gap-1"
          >
            <div className="text-quaternary">
              <AppIcon src="/assets/edit-icon.svg#id" width={20} height={20} />
            </div>
            <span className="text-quaternary text-base">Modifier</span>
          </CommonButton>
          <CommonButton
            variant="secondary"
            onClick={handleUseTemplate}
            className="flex-1"
          >
            <AppIcon
              src="/assets/arrow-right-2-icon.svg#id"
              width={20}
              height={20}
              className="mt-[1px]"
            />
            <span className="text-base font-normal">Utiliser ce modèle</span>
          </CommonButton>
        </div>
      )}
    </CardGradient>
  );
};

export default CardItem;
