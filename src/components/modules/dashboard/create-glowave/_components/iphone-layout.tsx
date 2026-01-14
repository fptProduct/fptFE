import AppIcon from "@/components/app/app-icon";

// import PwaInstallButton from "@/components/common/pwa-install-button";
// import PwaInstallButton from "@/components/common/pwa-install-button";
import Iphone from "@/assets/iphone.svg";
import Picture from "@/assets/picture-icon.svg";
import { cn } from "@/lib/utils";
import SvgIcon from "@/services/app/svg-icons";
import { getColorScheme } from "@/utils/colorScheme";

// Popup components - commented out but kept for future use
// import ExchangePopup from "./exchange-popup";
// import NotificationPreview from "./notification-preview";
// import QrPopup from "./qr-popup";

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
    position?: number;
  }>;
  widgetBackgroundColor?: string;
  widgetTextColor?: string;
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

const IphoneLayout = ({
  name = "Votre titre de l'application",
  bio = "Votre bio ici...",
  avatar,
  selectedSocialNetworks,
  backgroundColor = "WHITE",
  widgets = [],
  widgetBackgroundColor,
  widgetTextColor = "#ffffff",
}: IphoneLayoutProps) => {
  const {
    textMain,
    textLight,
    btnBg,
    avatarBg,
    btnLightBg,
    borderDark,
    isDarkBg,
  } = getColorScheme(backgroundColor);
  // Popup states - commented out but kept for future use
  // const [isExchangePopupOpen, setIsExchangePopupOpen] = useState(false);
  // const [isQrPopup, setIsQrPopup] = useState(false);
  // const [isNotificationPreview, setIsNotificationPreview] = useState(false);
  // const [isPwaPopupOpen, setIsPwaPopupOpen] = useState(false);

  const socialNetworksRows = selectedSocialNetworks
    ? splitIntoRows(selectedSocialNetworks, 5)
    : [];

  return (
    <div className="flex w-[300px] justify-center pt-5 xl:w-[400px]">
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
              "flex w-full items-start justify-between px-4",
              textMain,
            )}
          >
            <button
              className={cn(
                "relative size-8 cursor-not-allowed rounded-full border flex-center",
                btnBg,
                borderDark,
              )}
              disabled
              // onClick={() => setIsNotificationPreview(true)}
            >
              <AppIcon src="/assets/bell-icon.svg#id" width={12} height={16} />

              <div className="absolute -right-[7px] -top-[5px] size-4 rounded-full bg-crimsonBloom pt-[1px] text-[10px] text-white flex-center">
                3
              </div>
            </button>
            {/* App Icon */}
            <div
              className={cn(
                "flex size-20 items-center justify-center rounded-full",
                textLight,
                avatarBg,
              )}
            >
              {avatar ? (
                <img
                  src={avatar}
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

            <button
              className={cn(
                "size-8 cursor-not-allowed rounded-full border flex-center",
                btnBg,
                borderDark,
              )}
              disabled
              // onClick={() => setIsQrPopup(true)}
            >
              <AppIcon src="/assets/share-icon.svg#id" width={12} height={16} />
            </button>
          </div>
          {/* All Content - Scrollable */}
          <div className="flex w-full flex-col items-center px-4 pb-6">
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

            {/* Selected Social Networks */}
            {selectedSocialNetworks && selectedSocialNetworks.length > 0 && (
              <div
                className={cn(
                  "mt-2 flex flex-col items-center justify-center gap-2 text-sm",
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
                        width="20"
                        height="20"
                        className="cursor-not-allowed"
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-6 flex w-full flex-col">
              <button
                className={cn(
                  "flex h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-[14px]",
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
                  "mt-3 flex h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-[14px]",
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
              <div className="mt-[22px] flex gap-3">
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
            </div>

            {/* widgets */}
            <div className="mt-[22px] flex w-full flex-col gap-3">
              {[...widgets]
                .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
                .map((widget, index) => (
                  <div
                    key={`${widget.name}-${widget.url}-${index}`}
                    className={cn(
                      "relative flex h-[58px] cursor-not-allowed items-center rounded-[18px] border py-[17px] pl-[34px] pr-[10px] text-white",
                      isDarkBg ? "border-[#FFFFFF1A]" : "border-darkTranslucen",
                    )}
                    style={{
                      backgroundColor: widgetBackgroundColor,
                      color: widgetTextColor,
                    }}
                  >
                    <SvgIcon
                      url={widget.image}
                      alt={widget.name}
                      width="24"
                      height="24"
                      className="absolute left-[10px] top-1/2 -translate-y-1/2 cursor-not-allowed"
                    />
                    <span
                      className={cn(
                        "line-clamp-2 flex-1 break-words text-center text-sm font-medium",
                        widget.name.length > 10 ? "pr-0" : "pr-[20px]",
                      )}
                    >
                      {widget.name}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Exchange Popup - commented out but kept for future use
        {isExchangePopupOpen && (
          <div className="absolute inset-0 top-[100px] z-20 mx-auto flex h-[513px] w-[256px] items-center justify-center">
            <ExchangePopup
              onClose={() => setIsExchangePopupOpen(false)}
              disabled={true}
            />
          </div>
        )} */}

        {/* Notification Popup - commented out but kept for future use
        {isNotificationPreview && (
          <div className="absolute inset-0 top-[100px] z-20 mx-auto flex h-[458px] w-[256px] items-center justify-center">
            <NotificationPreview
              onClose={() => setIsNotificationPreview(false)}
            />
          </div>
        )} */}

        {/* QR Popup - commented out but kept for future use
        {isQrPopup && (
          <div className="background-calendar filter-blur absolute inset-0 top-[100px] z-50 mx-auto flex h-max w-[256px] rounded-2xl">
            <QrPopup
              onClose={() => setIsQrPopup(false)}
              className="h-full w-full !bg-transparent"
              id={id}
              isDisabled={true}
            />
          </div>
        )} */}
      </div>
    </div>
  );
};

export default IphoneLayout;
