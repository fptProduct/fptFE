import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";

import ArrowLeft from "@/assets/arrow-left.svg";
import Logo from "@/assets/Logo.svg";
import Picture from "@/assets/picture-icon.svg";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { getColorScheme } from "@/utils/colorScheme";

import ExchangePopup from "../dashboard/create-glowave/_components/exchange-popup";
import QrPopup from "../dashboard/create-glowave/_components/qr-popup";

// Mock user data - in a real app, this would come from an API
const mockUsers = {
  "user-1": {
    id: "user-1",
    title: "John Doe's GloWave",
    bio: "Welcome to John's personal GloWave page",
    preview: "https://randomuser.me/api/portraits/women/1.jpg",
    backgroundColor: "#ffffff",
    widgets: [
      {
        icon: "/assets/contact-icon.svg#id",
        name: "Contact",
        url: "#",
      },
      {
        icon: "/assets/exchange-icon.svg#id",
        name: "Exchange",
        url: "#",
      },
    ],
    widgetBackgroundColor: "#479d9d",
    widgetTextColor: "#ffffff",
    selectedSocialNetworks: [
      {
        icon: "/assets/facebook-icon.svg#id",
        name: "Facebook",
        value: "facebook",
      },
      {
        icon: "/assets/x-icon.svg#id",
        name: "x",
        value: "x",
      },
    ],
  },
  "user-2": {
    id: "user-2",
    title: "Jane Smith's GloWave",
    bio: "Jane's professional GloWave page",
    preview: "https://randomuser.me/api/portraits/men/4.jpg",
    backgroundColor: "#ffffff",
    widgets: [
      {
        icon: "/assets/contact-icon.svg#id",
        name: "Get in Touch",
        url: "#",
      },
    ],
    widgetBackgroundColor: "#4a90e2",
    widgetTextColor: "#ffffff",
    selectedSocialNetworks: [
      {
        icon: "/assets/linkedin-icon.svg#id",
        name: "LinkedIn",
        value: "linkedin",
      },
      {
        icon: "/assets/instagram-icon.svg#id",
        name: "Instagram",
        value: "instagram",
      },
    ],
  },
  "user-3": {
    id: "user-3",
    title: "Mike Johnson's GloWave",
    bio: "Mike's creative portfolio",
    preview: "https://randomuser.me/api/portraits/men/1.jpg",
    backgroundColor: "#0f0915",
    widgets: [
      {
        icon: "/assets/youtube-icon.svg#id",
        name: "Portfolio",
        url: "#",
      },
      {
        icon: "/assets/contact-icon.svg#id",
        name: "Contact",
        url: "#",
      },
    ],
    widgetBackgroundColor: "#479D9D",
    widgetTextColor: "#ffffff",
    selectedSocialNetworks: [
      {
        icon: "/assets/x-icon.svg#id",
        name: "Behance",
        value: "behance",
      },
      {
        icon: "/assets/youtube-icon.svg#id",
        name: "Dribbble",
        value: "dribbble",
      },
    ],
  },
};

const InfoPage = () => {
  const [isExchangePopupOpen, setIsExchangePopupOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Get user data based on ID
  const userData = id ? mockUsers[id as keyof typeof mockUsers] : null;

  // If no user data found, show error or redirect
  if (!userData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-red-500">User not found</h1>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
        >
          Go Back
        </button>
      </div>
    );
  }

  const {
    title,
    bio,
    preview,
    backgroundColor,
    widgets,
    widgetBackgroundColor,
    widgetTextColor,
    selectedSocialNetworks,
  } = userData;

  const { textMain, textSecondary, btnBg, btnLightBg, btnDarkBg, borderDark } =
    getColorScheme(backgroundColor);

  const handleBack = () => {
    navigate(RouteNames.MesGloWave + "/" + RouteNames.CreateMesGlowave);
  };

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor }}>
      {/* Header */}
      <div
        className={cn(
          "flex flex-shrink-0 items-center justify-between px-[15px] py-5",
          btnDarkBg,
        )}
      >
        <p className="flex items-center gap-2 text-sm font-medium text-white">
          <img src={Logo} alt="logo" className="size-[18px]" />
          Voici votre GloWave.
        </p>
        <button onClick={handleBack} className="flex items-center gap-2">
          <img src={ArrowLeft} alt="back" className="size-[14px] rotate-180" />
          <p className="text-sm font-medium text-lavenderGray">Modifier</p>
        </button>
      </div>

      {/* Content */}
      <div className="container mx-auto min-h-0 max-w-[470px] flex-1 overflow-y-auto p-6 pb-24 scrollbar-hide">
        <div
          className={cn(
            "flex w-full items-center justify-between px-4",
            textMain,
          )}
        >
          <button className={cn("rounded-full border p-2", btnBg, borderDark)}>
            <AppIcon src="/assets/bell-icon.svg#id" width={10} height={10} />
          </button>
          <button
            className={cn("rounded-full border p-2", btnBg, borderDark)}
            onClick={() => setIsPopupOpen(true)}
          >
            <AppIcon src="/assets/share-icon.svg#id" width={10} height={10} />
          </button>
        </div>
        {/* App Icon */}
        <div className="flex flex-col items-center">
          <div
            className={cn(
              "mt-5 flex size-16 items-center justify-center rounded-full",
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
            {title}
          </h2>
          <p className={cn("text-sm", textSecondary)}>{bio}</p>

          {selectedSocialNetworks && selectedSocialNetworks.length > 0 && (
            <div
              className={cn(
                "mt-2 flex items-center justify-center gap-2 text-sm",
                textMain,
              )}
            >
              {selectedSocialNetworks.slice(0, 5).map((item) => (
                <AppIcon key={item.name} src={item.icon} className="size-5" />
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
              "flex h-[44px] items-center justify-center gap-2 rounded-[14px]",
              btnBg,
              textMain,
            )}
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
          <button
            className={cn(
              "flex h-[44px] items-center justify-center gap-2 rounded-[14px]",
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
              "flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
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

          {isExchangePopupOpen && (
            <div className="absolute inset-0 z-20 flex items-center justify-center">
              <ExchangePopup onClose={() => setIsExchangePopupOpen(false)} />
            </div>
          )}
        </div>

        {/* widgets */}
        {widgets && widgets.length > 0 && (
          <div className="mt-4 flex w-full flex-col gap-2">
            {widgets.map((widget, idx) => (
              <div
                key={idx}
                className="relative rounded-xl px-4 py-3 text-center text-white"
                style={{
                  backgroundColor: widgetBackgroundColor,
                  color: widgetTextColor,
                }}
              >
                <AppIcon
                  src={widget.icon}
                  className="absolute left-4 top-1/2 size-5 -translate-y-1/2"
                />
                <span className="flex-1 text-sm">{widget.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {isPopupOpen && (
        <QrPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
      )}
    </div>
  );
};

export default InfoPage;
