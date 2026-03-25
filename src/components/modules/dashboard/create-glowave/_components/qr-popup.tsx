import { useRef } from "react";
import toast from "react-hot-toast";
import { QRCode } from "react-qrcode-logo";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { GlowaveActions } from "@/services/glowave/actions";
import { isPWAInstalled } from "@/utils/pwaDetection";

const URL_QR = window.location.origin;

const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );
};

interface ExchangePopupProps {
  id: string;
  className?: string;
  classNameClose?: string;
  onClose: () => void;
  isDisabled?: boolean;
}
const QrPopup = ({
  id,
  className = "",
  classNameClose = "",
  onClose,
  isDisabled,
}: ExchangePopupProps) => {
  const qrRef = useRef<HTMLDivElement>(null);

  const handleError = useHandleError();

  useClickOutside(qrRef, onClose);

  const shareUrl = `${URL_QR}/info/${id}/`;

  const onShareCLickGlowave = async () => {
    try {
      const isMobileOrPWA = isMobileDevice() || isPWAInstalled();

      if (isMobileOrPWA && navigator.share) {
        await navigator.share({
          title: "Partager GloWave Profile",
          text: "Découvre ma GloWave Profile",
          url: shareUrl,
        });
        await GlowaveActions.ShareGlowave(id);
      } else {
        await navigator.clipboard.writeText(shareUrl);
        toast.success("Lien copié");
        await GlowaveActions.ShareGlowave(id);
      }
    } catch (error: any) {
      if (error.name === "AbortError") {
        return;
      }
      handleError(error);
    }
  };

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

        <div className="mx-auto flex items-center justify-center overflow-hidden rounded bg-white p-[2px]">
          <QRCode
            value={`${URL_QR}/info/${id}/?share=true`}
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

        <CommonButton
          variant="primary"
          onClick={onShareCLickGlowave}
          disabled={isDisabled}
        >
          <AppIcon src="/assets/share-icon.svg#id" />
          <p className="text-base font-medium">Partagez</p>
        </CommonButton>
      </div>
    </div>
  );
};

export default QrPopup;
