import { useRef } from "react";
import { QRCode } from "react-qrcode-logo";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";
import { URL_QR } from "@/services/app/constants";

interface ExchangePopupProps {
  id: string;
  className?: string;
  classNameClose?: string;
  onClose: () => void;
}
const QrPopup = ({
  id,
  className = "",
  classNameClose = "",
  onClose,
}: ExchangePopupProps) => {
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
            className={cn("rounded-full bg-[#FFFFFF1F]", classNameClose)}
            classNameContent="text-white"
          />
        </div>

        {/* <img
          src={QR}
          alt=""
          className="flex size-[130px] w-full justify-center"
        /> */}

        <div className="mx-auto flex items-center justify-center overflow-hidden rounded bg-white p-[2px]">
          <QRCode
            value={URL_QR.replace(":id", id)}
            size={150}
            logoImage="/assets/logo-qr.svg"
            logoWidth={30}
            logoHeight={30}
            logoOpacity={1}
            logoPadding={5}
            removeQrCodeBehindLogo={true}
            ecLevel="H"
          />
        </div>

        <CommonButton variant="primary">
          <AppIcon src="/assets/share-icon.svg#id" />
          <p className="text-base font-medium">Partagez</p>
        </CommonButton>
      </div>
    </div>
  );
};

export default QrPopup;
