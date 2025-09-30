import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

// import PushTestPage from "../../push-test";
import NavBar from "../_components/navbar";

import Historical from "./historical";
import InProgress from "./in-progress";
import ReferralCard from "./referral-card";
import WalletCard from "./wallet-card";

const IN_PROGRESS = [
  {
    name: "k.estre@porsche.com",
    status: "En attente",
  },
  {
    name: "k.estre@porsche.com",
    status: "En attente",
  },
  {
    name: "k.estre@porsche.com",
    status: "En attente",
  },
];

const HISTORICAL = [
  {
    name: "Kevin Estre",
    daytime: "19 mai 2025",
    price: "20€",
  },
  {
    name: "Kevin Estre",
    daytime: "19 mai 2025",
    price: "20€",
  },
  {
    name: "Kevin Estre",
    daytime: "19 mai 2025",
    price: "20€",
  },
];

export interface SponsorshipProps {
  name: string;
  status: string;
}
export interface HistoricalProps {
  name: string;
  daytime: string;
  price: string;
}

const Sponsorship = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Parrainage</p>
          <CommonButton variant="primary">
            <div className="text-white">
              <AppIcon
                src="/assets/add-user-icon.svg#id"
                width={18}
                height={18}
              />
            </div>
            Parrainer
          </CommonButton>
        </div>
      </NavBar>
      <div className="mx-auto max-w-[393px] px-4 py-8 md:max-w-[560px] md:px-0">
        <div>
          <h2 className="text-xl font-semibold text-white">Parrainage</h2>
          <p className="text-sm font-medium text-lavenderGray">
            Gérer vos parrainages et votre cagnotte
          </p>
          {/* <PushTestPage /> */}
        </div>

        <WalletCard />

        <ReferralCard />

        <div className="mb-[30px]">
          <h2 className="mb-[15px] text-base font-medium text-lavenderGray">
            En cours
          </h2>
          <div className="flex flex-col gap-3">
            {/* In Progress Sponsorships */}
            {IN_PROGRESS.map((item) => (
              <InProgress
                key={item.name}
                name={item.name}
                status={item.status}
              />
            ))}
          </div>
        </div>

        <div className="mb-[60px] lg:mb-0">
          <h2 className="mb-[15px] text-base font-medium text-lavenderGray">
            Historique
          </h2>
          <div className="flex flex-col gap-3">
            {/* In Progress Sponsorships */}
            {HISTORICAL.map((item) => (
              <Historical
                key={item.name}
                name={item.name}
                daytime={item.daytime}
                price={item.price}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sponsorship;
