import { useState } from "react";

import AppIcon from "@/components/app/app-icon";

// import PwaInstallButton from "@/components/common/pwa-install-button";
import ArrowLeft from "@/assets/arrow-left.svg";
import Logo from "@/assets/Logo.svg";
import Picture from "@/assets/picture-icon.svg";
import { cn } from "@/lib/utils";
import { getColorScheme } from "@/utils/colorScheme";

import ExchangePopup from "./exchange-popup";
import NotificationPopup, {
  NotificationItemFormat,
} from "./notification-popup";
import QrPopup from "./qr-popup";
interface PreviewLayoutProps {
  name?: string;
  bio?: string;
  preview?: string | null;
  backgroundColor?: string;
  widgets?: Array<{ icon: string; name: string; url: string; image: string }>;
  widgetBackgroundColor?: string;
  widgetTextColor?: string;
  onClose?: () => void;
  selectedSocialNetworks?: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }[];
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

const PreviewLayout = ({
  name,
  bio,
  preview,
  backgroundColor = "#ffffff",
  widgets = [],
  widgetBackgroundColor,
  selectedSocialNetworks,
  widgetTextColor = "#ffffff",
  id,
  onClose,
}: PreviewLayoutProps) => {
  const { textMain, textSecondary, btnBg, btnLightBg, borderDark } =
    getColorScheme(backgroundColor);

  const [isExchangePopupOpen, setIsExchangePopupOpen] = useState(false);
  const [isQrPopup, setIsQrPopup] = useState(false);
  const [isNotificationPopup, setIsNotificationPopup] = useState(false);
  // const [showPwaPopup, setShowPwaPopup] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ backgroundColor }}
    >
      {/* Header */}
      <div className="flex flex-shrink-0 items-center justify-between border-b border-gray-200 bg-black px-[15px] py-5">
        <p className="flex items-center gap-2 text-sm font-medium">
          <img src={Logo} alt="logo" className="size-[18px]" />
          Voici votre GloWave.
        </p>
        <button onClick={onClose} className="flex items-center gap-2">
          <img src={ArrowLeft} alt="back" className="size-[14px] rotate-180" />
          <p className="text-sm font-medium text-lavenderGray">Modifier</p>
        </button>
      </div>

      {/* Content */}
      <div className="container mx-auto min-h-0 max-w-[470px] flex-1 overflow-y-auto px-3 py-6 pb-24 scrollbar-hide">
        <div
          className={cn(
            "flex w-full items-center justify-between px-4",
            textMain,
          )}
        >
          <div className="relative">
            <button
              className={cn("rounded-full border p-2", btnBg, borderDark)}
              onClick={() => setIsNotificationPopup(true)}
            >
              <AppIcon src="/assets/bell-icon.svg#id" width={10} height={10} />
            </button>

            <div className="bg-crimsonBloom absolute -right-[5px] -top-[5px] flex size-4 items-center justify-center rounded-full text-xs text-white">
              3
            </div>

            {isNotificationPopup && (
              <div className="absolute inset-0 top-[30px] z-20 mx-auto flex h-[550px] w-[276px] items-center justify-center">
                <NotificationPopup
                  notifications={notifications}
                  onClose={() => setIsNotificationPopup(false)}
                />
              </div>
            )}
          </div>
          <div className="relative">
            <button
              className={cn("rounded-full border p-2", btnBg, borderDark)}
              onClick={() => setIsQrPopup(true)}
            >
              <AppIcon src="/assets/share-icon.svg#id" width={10} height={10} />
            </button>
            {isQrPopup && (
              <div className="background-calendar filter-blur absolute right-0 top-[30px] z-50 mx-auto flex h-[550px] w-[276px] rounded-2xl">
                <QrPopup
                  onClose={() => setIsQrPopup(false)}
                  className="h-full w-full !bg-transparent"
                  id={id}
                />
              </div>
            )}
          </div>
        </div>
        {/* App Icon */}
        <div className="flex flex-col items-center">
          <div
            className={cn(
              "flex size-16 items-center justify-center rounded-full",
              btnBg,
            )}
          >
            {preview ? (
              <img
                src={preview}
                alt="appIcon"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <img src={Picture} alt="appIcon" className="size-8" />
            )}
          </div>

          {/* App Title */}
          <h2 className={cn("mt-4 text-center text-xl font-medium", textMain)}>
            {name}
          </h2>
          <p className={cn("text-sm", textSecondary)}>{bio}</p>

          {selectedSocialNetworks && selectedSocialNetworks.length > 0 && (
            <div
              className={cn("mt-2 flex items-center gap-2 text-sm", textMain)}
            >
              {selectedSocialNetworks.slice(0, 5).map((item) => (
                <img
                  alt={item.name}
                  key={item.name}
                  src={item.image}
                  // alt={item.name}
                  className="size-5 cursor-not-allowed"
                />
              ))}
              {selectedSocialNetworks.length > 5 && (
                <span className="flex size-4 items-center justify-center rounded-full text-xs font-bold">
                  ...
                </span>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex w-full flex-col space-y-3">
          <button
            className={cn(
              "flex h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-[14px]",
              btnBg,
              textMain,
            )}
            // onClick={() => setShowPwaPopup(true)}
          >
            <AppIcon
              src="/assets/download-icon.svg#id"
              width={18}
              height={18}
            />
            <p className={cn("text-sm font-medium", textMain)}>
              Installer l'application
            </p>
          </button>
          {/* <PwaInstallButton
            isOpen={showPwaPopup}
            onClose={() => setShowPwaPopup(false)}
            avatar={preview}
            name={name}
          /> */}
          <button
            className={cn(
              "flex h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-[14px]",
              btnBg,
              textMain,
            )}
          >
            <AppIcon src="/assets/bell-icon.svg#id" width={18} height={18} />
            <p className={cn("text-sm font-medium", textMain)}>
              Activer les notifications
            </p>
          </button>
        </div>

        {/* Contact and Exchange Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            className={cn(
              "flex h-[44px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
              btnLightBg,
              textMain,
            )}
          >
            <AppIcon src="/assets/contact-icon.svg#id" width={18} height={18} />
            Contact
          </button>
          <button
            className={cn(
              "flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
              btnLightBg,
              textMain,
            )}
            onClick={() => setIsExchangePopupOpen(true)}
          >
            <AppIcon
              src="/assets/exchange-icon.svg#id"
              width={18}
              height={18}
            />
            Échange
          </button>
        </div>

        {/* widgets */}
        {widgets && widgets.length > 0 && (
          <div className="mt-4 flex w-full flex-col gap-2">
            {widgets.map((widget, idx) => (
              <div
                key={idx}
                className="relative cursor-not-allowed rounded-xl px-4 py-3 text-center"
                style={{
                  backgroundColor: widgetBackgroundColor,
                  color: widgetTextColor,
                }}
              >
                <img
                  alt={widget.name}
                  src={widget.image}
                  width={24}
                  height={24}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                />
                <span className="flex-1 text-sm">{widget.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 md:hidden">
        {textMain === "text-black" ? (
          <img
            src="/assets/logo-glowave-black.svg"
            alt="logo-glowave-black"
            className="w-16"
          />
        ) : (
          <img
            src="/assets/logo-glowave.svg"
            alt="logo-glowave"
            className="w-16"
          />
        )}
      </div>
      {isExchangePopupOpen && (
        <div className="absolute inset-0 top-[110px] z-20 mx-auto flex h-[550px] w-[276px] items-center justify-center sm:top-[100px]">
          <ExchangePopup
            onClose={() => setIsExchangePopupOpen(false)}
            disabled={true}
          />
        </div>
      )}
    </div>
  );
};

export default PreviewLayout;
