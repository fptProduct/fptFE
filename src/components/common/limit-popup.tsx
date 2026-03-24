import { createPortal } from "react-dom";
import { useNavigate } from "react-router";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

interface LimitPopupProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  buttonText?: string;
  children?: React.ReactNode;
  className?: string;
  classNameChildren?: string;
}

const LimitPopup = ({
  isOpen,
  onClose,
  title,
  buttonText = "Mettre à niveau maintenant",
  children,
  className,
  classNameChildren,
}: LimitPopupProps) => {
  const navigate = useNavigate();
  const handleClick = () => {
    onClose();
    navigate(`${RouteNames.Billing}?tab=subscription`);
  };

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className={cn(
          "card-border-7 relative w-[480px] rounded-xl bg-mutedAubergine p-3 text-center",
          className,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="flex-1 text-base font-semibold text-white">{title}</h2>

          <CloseButton onClose={onClose} className="tw-flex-1" />
        </div>

        {children ? (
          <div
            className={cn(
              "mt-2 text-sm font-medium text-lavenderGray",
              classNameChildren,
            )}
          >
            {children}
          </div>
        ) : null}

        <div className="mt-3 flex items-center justify-center gap-3">
          <CommonButton
            variant="primary"
            onClick={handleClick}
            className="flex-1"
          >
            <span className="text-base">{buttonText}</span>
          </CommonButton>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default LimitPopup;
