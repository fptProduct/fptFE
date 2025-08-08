import AppIcon from "@/components/app/app-icon";
import CardNotification from "@/components/common/card-notification";

const WalletCardMesClient = () => {
  return (
    <CardNotification className="my-[30px] p-3" shadow>
      {/* Header */}
      <p className="mb-2 flex items-center gap-[6px] text-base font-semibold text-lavenderGray">
        <AppIcon src="/assets/wallet-icon.svg" width={16} height={16} />
        Mes commissions
      </p>
      {/* Buttons */}
      <div className="mt-2 grid grid-cols-1 gap-[10px] md:grid-cols-2">
        <div className="flex-1 p-3 text-Green">
          <p className="text-xs font-medium">Perçues</p>
          <p className="mt-1 text-[35px] font-semibold leading-none">2508€</p>
        </div>

        <div className="text-orangeYellow flex-1 p-3">
          <p className="text-xs font-medium">percevoir</p>
          <p className="mt-1 text-[35px] font-semibold leading-none">50€</p>
        </div>
      </div>
    </CardNotification>
  );
};

export default WalletCardMesClient;
