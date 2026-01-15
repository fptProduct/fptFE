import { useRef, useState } from "react";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";

interface PwaNotificationRequestPopupProps {
  onClose: () => void;
  onPermissionGranted: () => Promise<void>;
}

const PwaNotificationRequestPopup = ({
  onClose,
  onPermissionGranted,
}: PwaNotificationRequestPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const [isRequesting, setIsRequesting] = useState(false);

  const handleUserClose = () => {
    if (!isRequesting) {
      onClose();
    }
  };

  useClickOutside(popupRef, handleUserClose);

  const handleRequestPermission = async () => {
    setIsRequesting(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        await onPermissionGranted();
      }
    } catch (error) {
      console.error("Error requesting notification permission:", error);
    } finally {
      onClose();
      setIsRequesting(false);
    }
  };

  return (
    <div
      ref={popupRef}
      className="background-calendar filter-blur mx-auto h-max w-full max-w-sm overflow-y-auto rounded-2xl p-6 scrollbar-hide sm:max-w-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="text-lg font-semibold text-white">
          Activer les notifications
        </p>
        <CloseButton
          onClose={handleUserClose}
          className={cn(
            "rounded-full bg-[#FFFFFF1F]",
            isRequesting && "cursor-not-allowed opacity-50",
          )}
          classNameContent="text-white"
        />
      </div>
      <div className="flex flex-col gap-4">
        <p className="text-sm text-white/90">
          Souhaitez-vous recevoir des notifications de cette application ?
        </p>
        <div className="flex gap-3">
          <CommonButton
            onClick={handleUserClose}
            variant="secondary"
            className="flex-1 bg-white/20"
            disabled={isRequesting}
          >
            <span className="text-base">Plus tard</span>
          </CommonButton>

          <CommonButton
            onClick={handleRequestPermission}
            className="flex-1"
            disabled={isRequesting}
          >
            <span className="text-base">
              {isRequesting ? "En cours..." : "Autoriser"}
            </span>
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default PwaNotificationRequestPopup;
