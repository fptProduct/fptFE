import { useState } from "react";

import CommonButton from "@/components/common/button";

import Optione from "@/assets/option.svg";
import Share from "@/assets/share.svg";
import View from "@/assets/view.svg";
import useLockScroll from "@/hooks/use-lock-scroll";

import MobilePreviewLayout from "./mobile-preview-layout";

interface ButtonNavbarMobileProps {
  name?: string;
  bio?: string;
  preview?: string | null;
  backgroundColor?: string;
  widgets?: Array<{ icon: string; name: string; url: string; image: string }>;
  widgetBackgroundColor?: string;
  widgetTextColor?: string;
  selectedSocialNetworks?: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }[];
}

const ButtonNavbarMobile = ({
  name,
  bio,
  preview,
  backgroundColor,
  widgets,
  widgetBackgroundColor,
  widgetTextColor,
  selectedSocialNetworks,
}: ButtonNavbarMobileProps) => {
  const [showPreview, setShowPreview] = useState(false);
  useLockScroll(showPreview);

  const navButtons = [
    {
      id: "options",
      icon: Optione,
      label: "Options",
      alt: "Options",
      // onClick: () => { },
    },
    {
      id: "share",
      icon: Share,
      label: "Partager",
      alt: "Share",
      // onClick: () => { },
    },
    {
      id: "view",
      icon: View,
      label: "Voir",
      alt: "View",
      onClick: () => setShowPreview(true),
    },
  ];

  return (
    <>
      <div className="fixed left-0 right-0 top-[72px] flex justify-center border-b border-boderSidebar bg-darkButton p-4 md:hidden">
        <div className="flex w-full gap-4">
          {navButtons.map((button) => (
            <CommonButton
              key={button.id}
              variant="secondary"
              className="flex w-full items-center justify-center gap-2"
              onClick={button.onClick}
            >
              <img src={button.icon} alt={button.alt} className="h-4 w-4" />
              <p className="text-sm font-normal text-lavenderGray">
                {button.label}
              </p>
            </CommonButton>
          ))}
        </div>
      </div>

      {showPreview && (
        <MobilePreviewLayout
          name={name}
          bio={bio}
          preview={preview}
          backgroundColor={backgroundColor}
          widgets={widgets}
          widgetBackgroundColor={widgetBackgroundColor}
          widgetTextColor={widgetTextColor}
          onClose={() => setShowPreview(false)}
          selectedSocialNetworks={selectedSocialNetworks}
        />
      )}
    </>
  );
};

export default ButtonNavbarMobile;
