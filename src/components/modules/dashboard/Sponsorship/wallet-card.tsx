import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardNotification from "@/components/common/card-notification";

const WalletCard = () => {
  return (
    <CardNotification className="my-[30px] p-3" shadow>
      {/* Header */}
      <p className="mb-2 flex items-center gap-[6px] text-base font-semibold text-lavenderGray">
        <AppIcon src="/assets/wallet-icon.svg#id" width={16} height={16} />
        Ma cagnotte
      </p>

      {/* Amount */}
      <p className="text-[35px] font-semibold leading-[30.2px]">€120</p>

      {/* Buttons */}
      <div className="mt-[26px] grid grid-cols-1 gap-[10px] md:grid-cols-2">
        <CommonButton variant="primary" className="flex-1">
          Utiliser dans GloWave
        </CommonButton>
        <CommonButton variant="secondary" className="flex-1">
          Demander un retrait
        </CommonButton>
      </div>
    </CardNotification>
  );
};

export default WalletCard;
