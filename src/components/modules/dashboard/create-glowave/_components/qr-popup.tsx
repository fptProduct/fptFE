import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";
import Overlay from "@/components/common/overlay";

import Share from "@/assets/share.svg";

import QR from "/public/assets/qr-icon.svg";

interface ExchangePopupProps {
  isOpen: boolean;
  onClose: () => void;
}
const QrPopup = ({ isOpen, onClose }: ExchangePopupProps) => {
  return (
    <Overlay isOpen={isOpen} onClose={onClose}>
      <div
        className="fixed left-1/2 top-1/2 z-[100] w-[350px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl dark:bg-GunmetalGray"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-6">
          <div className="flex w-full items-center justify-between">
            <p className="text-base font-medium text-white">
              Partager votre GloWave
            </p>
            <CloseButton onClose={onClose} />
          </div>

          <img
            src={QR}
            alt=""
            className="flex size-[130px] w-full justify-center"
          />

          <CommonButton variant="primary">
            <img src={Share} alt="Share" />
            <p className="text-base font-medium">Partager</p>
          </CommonButton>
        </div>
      </div>
    </Overlay>
  );
};

export default QrPopup;
