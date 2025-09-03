import { useRef } from "react";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";

import QR from "/public/assets/qr-icon.svg";

interface ExchangePopupProps {
  className?: string;
  onClose: () => void;
}
const QrPopup = ({ className = "", onClose }: ExchangePopupProps) => {
  const qrRef = useRef<HTMLDivElement>(null);

  useClickOutside(qrRef, onClose);

  return (
    <div
      ref={qrRef}
      className={cn(
        "rounded-2xl bg-white p-3 shadow-xl dark:bg-GunmetalGray",
        className,
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-col gap-6">
        <div className="flex w-full items-center justify-between">
          <p className="text-base font-medium text-white">Partager</p>
          <CloseButton
            onClose={onClose}
            className="rounded-full bg-[#FFFFFF1F]"
            classNameContent="text-white"
          />
        </div>

        <img
          src={QR}
          alt=""
          className="flex size-[130px] w-full justify-center"
        />

        <CommonButton variant="primary">
          <AppIcon src="/assets/share-icon.svg#id" />
          <p className="text-base font-medium">Partagez</p>
        </CommonButton>
      </div>
    </div>
  );
};

export default QrPopup;
