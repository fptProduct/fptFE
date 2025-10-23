import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";

import NavBar from "../_components/navbar";

import CardPVC from "./card-pvc";

const ShopPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const navigate = useNavigate();
  const onClickNavigate = (price: string) => {
    navigate(`${RouteNames.Shop}/${RouteNames.CardPVCPreview}`, {
      state: { price },
    });
  };

  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <div className="flex">
            <p className="text-lg font-semibold">Shop</p>
          </div>

          <div className="flex items-center gap-1 p-[6px]">
            <AppIcon src="/assets/shop-icon.svg#id" width={18} height={18} />
            <p className="text-sm font-medium text-lavenderGray">Panier</p>
          </div>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[980px] px-4 py-8">
        <div>
          <h3 className="text-xl font-semibold text-white">Shop</h3>
          <p className="text-sm font-medium text-lavenderGray">
            Enrichissez votre univers GloWave avec notre collection de produits
            dérivés.
          </p>
        </div>

        {/* card PVC */}
        <div className="mt-[30px] flex justify-center gap-4 sm:justify-start">
          <CardPVC
            title="Carte PVC"
            description="Une carte de visite en PVC, QR code et puce NFC intégrée."
            price="39,90"
            onClick={onClickNavigate}
          />
        </div>
      </div>
    </>
  );
};

export default ShopPage;
