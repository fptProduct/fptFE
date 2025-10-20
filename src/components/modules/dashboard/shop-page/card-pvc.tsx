import AppIcon from "@/components/app/app-icon";

const CardPVC = () => {
  return (
    <div className="w-[316px] cursor-pointer">
      <div className="card-border-2 rounded-xl px-[58px] py-3">
        <AppIcon src="/assets/card-pvc-icon.svg" width={200} height={158} />
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <h3 className="text-lg font-semibold">Carte PVC</h3>
        <p className="text-sm font-medium text-lavenderGray">
          Une carte de visite en PVC, QR code et puce NFC intégrée.
        </p>
        <p>39,90€</p>
      </div>
    </div>
  );
};

export default CardPVC;
