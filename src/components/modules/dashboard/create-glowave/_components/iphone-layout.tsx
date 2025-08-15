import { useState } from "react";

import AppIcon from "@/components/app/app-icon";

import Iphone from "@/assets/iphone.svg";
// import IconIphone from "@/assets/iphone-icon.svg";
import Picture from "@/assets/picture-icon.svg";
import { cn } from "@/lib/utils";
import { getColorScheme } from "@/utils/colorScheme";

import ExchangePopup from "./exchange-popup";

interface IphoneLayoutProps {
  title?: string;
  bio?: string;
  preview?: string | null;
  selectedSocialNetworks?: {
    icon: string;
    name: string;
    value: string;
  }[];
  backgroundColor?: string;
  widgets?: Array<{
    icon: string;
    name: string;
    url: string;
  }>;
  widgetBackgroundColor?: string;
  widgetTextColor?: string;
}

const IphoneLayout = ({
  title = "Votre titre de l'application",
  bio = "Votre bio ici...",
  preview,
  selectedSocialNetworks,
  backgroundColor = "#ffffff",
  widgets = [],
  widgetBackgroundColor,
  widgetTextColor = "#ffffff",
}: IphoneLayoutProps) => {
  const { textMain, textSecondary, btnBg, btnLightBg } =
    getColorScheme(backgroundColor);
  const [isExchangePopupOpen, setIsExchangePopupOpen] = useState(false);

  return (
    <div className="flex w-[400px] justify-center py-5">
      <div className="relative">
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
          className="absolute inset-x-[15px] inset-y-[10px] z-0 w-[90%] overflow-y-auto rounded-[40px] pt-14 scrollbar-hide"
          style={{ backgroundColor }}
        >
          {/* All Content - Scrollable */}
          <div className="flex w-full flex-col items-center pb-6">
            {/* App Icon */}
            <div
              className={cn(
                "mt-3 flex size-16 items-center justify-center rounded-full",
                btnBg,
              )}
            >
              <div className=""></div>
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
            <h2
              className={cn(
                "mt-4 max-w-[200px] truncate text-center text-lg font-medium",
                textMain,
              )}
            >
              {title}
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
                  <AppIcon key={item.name} src={item.icon} />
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
              >
                <AppIcon
                  src="/assets/download-icon.svg#id"
                  width={18}
                  height={18}
                />
                <p className="text-sm">Installer l'application</p>
              </button>

              <button
                className={cn(
                  "flex h-[44px] items-center justify-center gap-2 rounded-[14px]",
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
                    "flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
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
                    className="relative rounded-xl px-4 py-3 text-center text-white"
                    style={{
                      backgroundColor: widgetBackgroundColor,
                      color: widgetTextColor,
                    }}
                  >
                    <AppIcon
                      src={widget.icon}
                      className="absolute left-2 top-1/2 size-5 -translate-y-1/2"
                    />
                    <span className="flex-1 text-sm">{widget.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Exchange Popup - Positioned over the entire iPhone frame */}
        {isExchangePopupOpen && (
          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <ExchangePopup onClose={() => setIsExchangePopupOpen(false)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default IphoneLayout;
