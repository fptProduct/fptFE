import { useState } from "react";

import AppIcon from "@/components/app/app-icon";

// import PwaInstallButton from "@/components/common/pwa-install-button";
// import PwaInstallButton from "@/components/common/pwa-install-button";
import Iphone from "@/assets/iphone.svg";
import Picture from "@/assets/picture-icon.svg";
import { cn } from "@/lib/utils";
import SvgIcon from "@/services/app/svg-icons";
import { getColorScheme } from "@/utils/colorScheme";

import ExchangePopup from "./exchange-popup";
import NotificationPopup, {
  NotificationItemFormat,
} from "./notification-popup";
import QrPopup from "./qr-popup";

interface IphoneLayoutProps {
  name?: string;
  bio?: string;
  avatar?: string | null;
  selectedSocialNetworks?: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }[];
  backgroundColor?: string;
  widgets?: Array<{
    icon: string;
    name: string;
    url: string;
    image: string;
  }>;
  widgetBackgroundColor?: string;
  widgetTextColor?: string;
  id: string;
}

// Mock notification data matching the image
const notifications: NotificationItemFormat[] = [
  {
    id: "1",
    title: "Titre notification 1",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
    timestamp: "il y a 10 minutes",
    isRead: false,
  },
  {
    id: "2",
    title: "Titre notification 2",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
    timestamp: "il y a 1 heure",
    isRead: true,
  },
  {
    id: "3",
    title: "Titre notification 3",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
    timestamp: "il y a 2 heures",
    isRead: false,
  },
];

const IphoneLayout = ({
  name = "Votre titre de l'application",
  bio = "Votre bio ici...",
  avatar,
  selectedSocialNetworks,
  backgroundColor = "WHITE",
  widgets = [],
  widgetBackgroundColor,
  widgetTextColor = "#ffffff",
  id,
}: IphoneLayoutProps) => {
  const { textMain, textSecondary, btnBg, btnLightBg, borderDark } =
    getColorScheme(backgroundColor);
  const [isExchangePopupOpen, setIsExchangePopupOpen] = useState(false);
  const [isQrPopup, setIsQrPopup] = useState(false);
  const [isNotificationPopup, setIsNotificationPopup] = useState(false);
  // const [isPwaPopupOpen, setIsPwaPopupOpen] = useState(false);

  return (
    <div className="flex w-[300px] justify-center py-5 xl:w-[400px]">
      <div className="relative">
        {/* <div
          className="text-center text-xl font-bold"
          style={{ color: textMain }}
        >
          {name}
        </div> */}
        <img src={Iphone} alt="Iphone" className="relative w-[280px]" />

        {/* Dynamic Island */}
        <div className="absolute left-1/2 top-[20px] z-10 h-[30px] w-[95px] -translate-x-1/2 rounded-[20px] bg-black"></div>
        <div className={cn(textMain, "absolute right-5 top-[32px] z-10")}>
          {/* <img
            src="/assets/icon-iphone.svg"
            alt=""
            // className="absolute right-5 top-[32px] z-10"
          /> */}
          <AppIcon src="/assets/icon-iphone.svg#id" width={235} height={11} />
        </div>

        {/* Content Area */}
        <div
          className="absolute inset-x-[15px] inset-y-[10px] z-0 flex w-[90%] flex-col items-end overflow-y-auto rounded-[40px] pt-14 scrollbar-hide"
          style={{ backgroundColor }}
        >
          <div
            className={cn(
              "flex w-full items-center justify-between px-4",
              textMain,
            )}
          >
            <button
              className={cn(
                "relative rounded-full border p-2",
                isNotificationPopup && "pointer-events-none cursor-default",
                btnBg,
                borderDark,
              )}
              onClick={() => {
                setIsNotificationPopup(true);
              }}
            >
              <AppIcon src="/assets/bell-icon.svg#id" width={10} height={10} />

              <div className="bg-crimsonBloom absolute -right-[5px] -top-[5px] flex size-4 items-center justify-center rounded-full text-xs text-white">
                3
              </div>
            </button>
            <button
              className={cn(
                "rounded-full border p-2",
                isQrPopup && "pointer-events-none cursor-default",
                btnBg,
                borderDark,
              )}
              onClick={() => {
                setIsQrPopup(true);
              }}
            >
              <AppIcon src="/assets/share-icon.svg#id" width={10} height={10} />
            </button>
          </div>
          {/* All Content - Scrollable */}
          <div className="flex w-full flex-col items-center pb-6">
            {/* App Icon */}
            <div
              className={cn(
                "flex size-16 items-center justify-center rounded-full",
                btnBg,
              )}
            >
              {avatar ? (
                <img
                  src={avatar}
                  alt="appIcon"
                  className="size-full rounded-full object-cover"
                />
              ) : (
                <img src={Picture} alt="appIcon" className="size-8" />
              )}
            </div>

            {/* App Title */}
            <h2
              className={cn(
                "max-w-[200px] truncate text-center text-lg font-medium",
                textMain,
              )}
            >
              {name}
            </h2>
            <p className={cn("max-w-[100px] truncate text-sm", textSecondary)}>
              {bio}
            </p>

            {/* Selected Social Networks */}
            {selectedSocialNetworks && selectedSocialNetworks.length > 0 && (
              <div
                className={cn("mt-2 flex items-center gap-2 text-sm", textMain)}
              >
                {selectedSocialNetworks.slice(0, 5).map((item) => (
                  <SvgIcon
                    key={item.name}
                    url={item.image}
                    alt={item.name}
                    width="20"
                    height="20"
                    className="cursor-not-allowed"
                  />
                ))}
                {selectedSocialNetworks.length > 5 && (
                  <span className="flex size-4 items-center justify-center rounded-full text-xs font-bold">
                    ...
                  </span>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-6 flex w-full flex-col space-y-3 px-4">
              <button
                className={cn(
                  "flex h-[44px] items-center justify-center gap-2 rounded-[14px]",
                  btnLightBg,
                  textMain,
                  "px-4 py-2",
                )}
                // onClick={() => setIsPwaPopupOpen(true)}
              >
                <AppIcon
                  src="/assets/download-icon.svg#id"
                  width={18}
                  height={18}
                />
                <p className="text-sm">Installer l'application</p>
              </button>
              {/* <PwaInstallButton
                isOpen={isPwaPopupOpen}
                onClose={() => setIsPwaPopupOpen(false)}
                avatar={avatar}
                name={name}
              /> */}

              <button
                className={cn(
                  "flex h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-[14px]",
                  btnLightBg,
                  textMain,
                )}
              >
                <AppIcon
                  src="/assets/bell-icon.svg#id"
                  width={18}
                  height={18}
                />
                <p className="text-sm">Activer les notifications</p>
              </button>

              {/* Contact and Exchange Buttons */}
              <div className="mt-4 flex gap-3">
                <button
                  className={cn(
                    "flex h-[44px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
                    btnLightBg,
                    textMain,
                  )}
                >
                  <AppIcon
                    src="/assets/contact-icon.svg#id"
                    width={18}
                    height={18}
                  />
                  Contact
                </button>
                <button
                  className={cn(
                    "flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
                    btnLightBg,
                    textMain,
                  )}
                  onClick={() => {
                    setIsExchangePopupOpen(true);
                  }}
                >
                  <AppIcon
                    src="/assets/exchange-icon.svg#id"
                    width={18}
                    height={18}
                  />
                  Échange
                </button>
              </div>
            </div>

            {/* widgets */}
            {widgets && widgets.length > 0 && (
              <div className="mt-4 flex w-full flex-col gap-2 px-4">
                {widgets.map((widget, id) => (
                  <div
                    key={id}
                    className="relative cursor-not-allowed rounded-xl px-4 py-3 text-center text-white"
                    style={{
                      backgroundColor: widgetBackgroundColor,
                      color: widgetTextColor,
                    }}
                  >
                    <SvgIcon
                      key={widget.name}
                      url={widget.image}
                      alt={widget.name}
                      width="24"
                      height="24"
                      className="absolute left-4 top-1/2 size-5 -translate-y-1/2 cursor-not-allowed"
                    />
                    <span className="line-clamp-1 flex-1 break-all px-7 text-sm">
                      {widget.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Exchange Popup - Positioned over the entire iPhone frame */}
        {isExchangePopupOpen && (
          <div className="absolute inset-0 top-[100px] z-20 mx-auto flex h-full w-[256px] items-center justify-center">
            <ExchangePopup
              onClose={() => setIsExchangePopupOpen(false)}
              disabled={true}
            />
          </div>
        )}

        {/* Notification Popup - Positioned over the entire iPhone frame */}
        {isNotificationPopup && (
          <div className="absolute inset-0 top-[100px] z-20 mx-auto flex h-full w-[256px] items-center justify-center">
            <NotificationPopup
              notifications={notifications}
              onClose={() => setIsNotificationPopup(false)}
            />
          </div>
        )}

        {/* QR Popup - Positioned over the entire iPhone frame */}
        {isQrPopup && (
          <div className="background-calendar filter-blur absolute inset-0 top-[100px] z-50 mx-auto flex h-full w-[256px] rounded-2xl">
            <QrPopup
              onClose={() => setIsQrPopup(false)}
              className="h-full w-full !bg-transparent"
              id={id}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default IphoneLayout;
