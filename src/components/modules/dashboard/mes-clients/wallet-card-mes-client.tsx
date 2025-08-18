import AppIcon from "@/components/app/app-icon";
import CardNotification from "@/components/common/card-notification";

const WalletCardMesClient = () => {
  return (
    <CardNotification className="my-[30px] p-3" shadow>
      {/* Header */}
      <p className="mb-2 flex items-center gap-[6px] text-base font-semibold text-lavenderGray">
        <AppIcon src="/assets/wallet-icon.svg#id" width={16} height={16} />
        Mes commissions
      </p>
      {/* Buttons */}
      <div className="ms:gap-[10px] mt-2 grid grid-cols-1 gap-0 md:grid-cols-2">
        <div className="flex-1 p-3 text-Green">
          <div className="flex items-center gap-1 text-xs font-medium">
            <p className="block sm:hidden">Déjà</p>
            <p>Perçues</p>
          </div>
          <p className="mt-1 text-[35px] font-semibold leading-none">2508€</p>
        </div>

        <div className="flex-1 p-3 text-orangeYellow">
          <p className="text-xs font-medium">À percevoir</p>
          <p className="mt-1 text-[35px] font-semibold leading-none">50€</p>
        </div>
      </div>
    </CardNotification>
  );
};

export default WalletCardMesClient;
