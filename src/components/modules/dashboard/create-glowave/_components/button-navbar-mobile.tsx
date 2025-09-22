import CommonButton from "@/components/common/button";

import Optione from "@/assets/option.svg";
import Share from "@/assets/share.svg";
import View from "@/assets/view.svg";
interface ButtonNavbarMobileProps {
  setShowPreview: (value: boolean) => void;
  setShowOptionsPopup: (value: boolean) => void;
  setShowQrPopup: (value: boolean) => void;
}

const ButtonNavbarMobile = ({
  setShowPreview,
  setShowOptionsPopup,
  setShowQrPopup,
}: ButtonNavbarMobileProps) => {
  const navButtons = [
    {
      id: "options",
      icon: Optione,
      label: "Options",
      alt: "Options",
      onClick: () => {
        setShowOptionsPopup(true);
      },
    },
    {
      id: "share",
      icon: Share,
      label: "Partager",
      alt: "Share",
      onClick: () => setShowQrPopup(true),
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
    <div className="fixed left-0 right-0 top-[72px] z-40 flex justify-center border-b border-boderSidebar bg-darkButton p-4 md:hidden">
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
  );
};

export default ButtonNavbarMobile;
