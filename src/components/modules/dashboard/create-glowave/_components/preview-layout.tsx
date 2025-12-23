import { useState } from "react";

import AppIcon from "@/components/app/app-icon";

// import PwaInstallButton from "@/components/common/pwa-install-button";
import ArrowLeft from "@/assets/arrow-left.svg";
import Logo from "@/assets/Logo-1.svg";
import Picture from "@/assets/picture-icon.svg";
import useCheckAdmin from "@/hooks/use-check-admin";
import { cn } from "@/lib/utils";
import SvgIcon from "@/services/app/svg-icons";
import { getColorScheme } from "@/utils/colorScheme";

import ExchangePopup from "./exchange-popup";
// Popup components - commented out but kept for future use
// import NotificationPreview from "./notification-preview";
// import QrPopup from "./qr-popup";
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
  id?: string;
}

// Helper function to split social networks into balanced rows
const splitIntoRows = <T,>(items: T[], maxPerRow: number = 5): T[][] => {
  if (items.length <= maxPerRow) {
    return [items];
  }

  const rows: T[][] = [];
  let currentRow: T[] = [];

  for (let i = 0; i < items.length; i++) {
    currentRow.push(items[i]);

    // If current row is full or it's the last item, start a new row
    if (
      currentRow.length === maxPerRow ||
      (i === items.length - 1 && currentRow.length > 0)
    ) {
      rows.push(currentRow);
      currentRow = [];
    }
  }

  return rows;
};

const PreviewLayout = ({
  name,
  bio,
  preview,
  backgroundColor = "#ffffff",
  widgets = [],
  widgetBackgroundColor,
  selectedSocialNetworks,
  widgetTextColor = "#ffffff",
  // id,
  onClose,
}: PreviewLayoutProps) => {
  const {
    textMain,
    textLight,
    btnBg,
    avatarBg,
    btnLightBg,
    borderDark,
    btnDarkBg,
    isDarkBg,
  } = getColorScheme(backgroundColor);

  const [isExchangePopupOpen, setIsExchangePopupOpen] = useState(false);
  // Popup states - commented out but kept for future use
  // const [isQrPopup, setIsQrPopup] = useState(false);
  // const [isNotificationPreview, setIsNotificationPreview] = useState(false);
  // const [showPwaPopup, setShowPwaPopup] = useState(false);

  const isAdminMode = useCheckAdmin();

  const socialNetworksRows = selectedSocialNetworks
    ? splitIntoRows(selectedSocialNetworks, 5)
    : [];

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex flex-col overflow-auto scrollbar-hide",
        isAdminMode && "top-[43px]",
      )}
      style={{ backgroundColor }}
    >
      {/* Header */}
      <div
        className={cn(
          "sticky top-0 z-40 flex flex-shrink-0 items-center justify-between border-b px-[15px] py-5",
          btnDarkBg,
        )}
      >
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
      <div className="container mx-auto max-w-[436px] flex-1 px-3 py-[28px] scrollbar-hide sm:px-0">
        <div
          className={cn("flex w-full items-start justify-between", textMain)}
        >
          <div className="relative">
            <button
              className={cn(
                "size-8 cursor-not-allowed rounded-full border opacity-50 flex-center",
                btnBg,
                borderDark,
              )}
              disabled
              // onClick={() => setIsNotificationPreview(true)}
            >
              <AppIcon src="/assets/bell-icon.svg#id" width={12} height={16} />
            </button>

            <div className="absolute -right-[5px] -top-[5px] flex size-4 items-center justify-center rounded-full bg-crimsonBloom text-xs text-white">
              3
            </div>

            {/* Notification popup - commented out but kept for future use
            {isNotificationPreview && (
              <div className="absolute inset-0 top-[30px] z-20 mx-auto flex h-[550px] w-[276px] items-center justify-center">
                <NotificationPreview
                  onClose={() => setIsNotificationPreview(false)}
                />
              </div>
            )} */}
          </div>
          {/* App Icon */}
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex size-20 items-center justify-center rounded-full",
                textLight,
                avatarBg,
              )}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="appIcon"
                  className="size-full rounded-full object-cover"
                />
              ) : (
                <SvgIcon
                  url={Picture}
                  width="32px"
                  height="32px"
                  alt="appIcon"
                  className="size-8"
                />
              )}
            </div>

            {/* App Title */}
            <h2
              className={cn(
                "mt-3 max-w-[200px] break-words text-center text-lg font-semibold",
                textMain,
              )}
            >
              {name || "Votre titre de l'application"}
            </h2>
            <p
              className={cn(
                "mt-1 max-w-[200px] break-words text-center text-sm font-medium",
                textLight,
              )}
            >
              {bio || "Votre bio ici..."}
            </p>

            {selectedSocialNetworks && selectedSocialNetworks.length > 0 && (
              <div
                className={cn(
                  "mt-4 flex flex-col items-center justify-center gap-2 text-sm",
                  textLight,
                )}
              >
                {socialNetworksRows.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="flex items-center justify-center gap-2"
                  >
                    {row.map((item) => (
                      <SvgIcon
                        key={item.name}
                        url={item.image}
                        alt={item.name}
                        className="size-5 cursor-not-allowed"
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="relative">
            <button
              className={cn(
                "size-8 cursor-not-allowed rounded-full border opacity-50 flex-center",
                btnBg,
                borderDark,
              )}
              disabled
              // onClick={() => setIsQrPopup(true)}
            >
              <AppIcon src="/assets/share-icon.svg#id" width={12} height={16} />
            </button>
            {/* QR popup - commented out but kept for future use
            {isQrPopup && (
              <div className="background-calendar filter-blur absolute right-0 top-[30px] z-20 mx-auto flex h-max w-[276px] rounded-2xl">
                <QrPopup
                  onClose={() => setIsQrPopup(false)}
                  className="h-max w-full !bg-transparent"
                  id={id || ""}
                  isDisabled={true}
                />
              </div>
            )} */}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex w-full flex-col space-y-3">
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
            <AppIcon src="/assets/bell-icon.svg#id" width={20} height={20} />
            <p className={cn("text-sm font-medium", textMain)}>
              Activer les notifications
            </p>
          </button>
        </div>

        {/* Contact and Exchange Buttons */}
        <div className="mt-[22px] flex gap-3">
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
              "flex h-[44px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
              btnLightBg,
              textMain,
            )}
            disabled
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
        <div className="mt-[22px] flex w-full flex-col gap-3">
          {widgets.map((widget, idx) => (
            <div
              key={idx}
              className={cn(
                "relative rounded-[18px] border py-[17px] pl-[34px] pr-[10px] text-white",
                isDarkBg ? "border-[#FFFFFF1A]" : "border-darkTranslucen",
              )}
              style={{
                backgroundColor: widgetBackgroundColor,
                color: widgetTextColor,
              }}
            >
              <SvgIcon
                alt={widget.name}
                url={widget.image}
                width="24"
                height="24"
                className="absolute left-4 top-1/2 -translate-y-1/2"
              />
              <span
                className={cn(
                  "block flex-1 break-words text-center text-sm font-medium",
                  widget.name.length > 10 ? "pr-0" : "pr-[20px]",
                )}
              >
                {widget.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-3 flex-center lg:hidden">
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
        <div className="absolute inset-0 top-[110px] z-20 mx-auto flex h-[513px] w-[276px] items-center justify-center sm:top-[100px]">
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
