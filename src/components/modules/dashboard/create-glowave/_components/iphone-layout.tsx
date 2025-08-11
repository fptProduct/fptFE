// import AppIcon from "@/components/app/app-icon";

import Bell from "@/assets/bell-icon.svg";
import Contact from "@/assets/contact-copy.svg";
import Download from "@/assets/Download.svg";
import Exchange from "@/assets/exchange.svg";
import IconIphone from "@/assets/icon-iphone.svg";
import Iphone from "@/assets/iphone.svg";
import Picture from "@/assets/picture-icon.svg";
import { cn } from "@/lib/utils";
import { getColorScheme } from "@/utils/colorScheme";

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

  return (
    <div className="flex w-[400px] justify-center py-5">
      <div className="relative">
        <img src={Iphone} alt="Iphone" className="relative w-[280px]" />

        {/* Dynamic Island */}
        <div className="absolute left-1/2 top-[20px] z-10 h-[30px] w-[95px] -translate-x-1/2 rounded-[20px] bg-black"></div>
        <div className={cn(textMain)}>
          <img
            src={IconIphone}
            alt=""
            className="absolute right-5 top-[32px] z-10"
          />
          {/* <AppIcon src={IconIphone} className="absolute right-5 top-[32px] z-10" /> */}
        </div>

        {/* Content Area */}
        <div
          className="scrollbar-hide absolute inset-x-[15px] inset-y-[10px] z-0 w-[90%] overflow-y-auto rounded-[40px] pt-14"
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
                  <img
                    key={item.name}
                    src={item.icon}
                    alt={item.name}
                    className="size-5"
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
                  "flex items-center gap-2 rounded-xl",
                  btnLightBg,
                  textMain,
                  "px-4 py-2",
                )}
              >
                <img src={Download} alt="download" className="size-4" />
                {/* <AppIcon src={Download} className="size-4" /> */}
                <p className="text-sm">Installer l'application</p>
              </button>
              <button
                className={cn(
                  "flex items-center gap-2 rounded-xl",
                  btnLightBg,
                  textMain,
                  "px-4 py-2",
                )}
              >
                <img src={Bell} alt="notification" className="size-4" />
                {/* <AppIcon src={Bell} className="size-4" /> */}
                <p className="text-sm">Activer les notifications</p>
              </button>
            </div>

            {/* Contact and Exchange Buttons */}
            <div className="mt-4 flex gap-3 px-4">
              <button
                className={cn(
                  "flex items-center gap-2 rounded-lg",
                  "px-4 py-2 text-sm",
                  btnLightBg,
                  textMain,
                )}
              >
                <img src={Contact} alt="contact" className="size-5" />
                {/* <AppIcon src={Contact} className="size-5" /> */}
                Contact
              </button>
              <button
                className={cn(
                  "flex items-center gap-2 rounded-lg",
                  "px-4 py-2 text-sm",
                  btnLightBg,
                  textMain,
                )}
              >
                <img src={Exchange} alt="exchange" className="size-5" />
                {/* <AppIcon src={Exchange} className="size-5" /> */}
                Échange
              </button>
            </div>

            {/* widgets */}
            {widgets && widgets.length > 0 && (
              <div className="mt-4 flex w-full flex-col gap-2 px-4">
                {widgets.map((widget, id) => (
                  <div
                    key={id}
                    className="relative rounded-xl px-4 py-3 text-center"
                    style={{
                      backgroundColor: widgetBackgroundColor,
                      color: widgetTextColor,
                    }}
                  >
                    <img
                      src={widget.icon}
                      alt={widget.name}
                      className="absolute left-2 top-1/2 size-5 -translate-y-1/2"
                    />
                    <span className="flex-1 text-sm">{widget.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IphoneLayout;
