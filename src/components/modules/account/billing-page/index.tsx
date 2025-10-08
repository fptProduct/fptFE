import { useSearchParams } from "react-router-dom";

import ButtonActive from "./button-active";
import ModifyBilling from "./modify-billing";
import Subscription from "./subscription";

export type TabBillingType = "billing" | "subscription";

const tabs = [
  { id: "billing" as TabBillingType, label: "Facturation" },
  { id: "subscription" as TabBillingType, label: "Abonnement" },
];
const BillingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = ((searchParams.get("tab") as TabBillingType) ||
    "billing") as TabBillingType;

  const handleChangeTab = (tab: TabBillingType) => {
    setSearchParams({ tab });
  };
  return (
    <div className="mx-auto mt-8 max-w-[560px]">
      <h4 className="text-xl font-semibold">Facturation</h4>
      <p className="text-sm font-medium text-lavenderGray">
        Gérez votre facturation
      </p>
      <div className="input-border bill-card-gradient bg-sideBar mt-[31px] rounded-xl border-[2px] px-4 py-3">
        <div className="flex items-center gap-1">
          <div className="size-[6px] rounded-full bg-emerald"></div>
          <div className="flex items-center gap-1 text-sm font-medium">
            <p>Abonnement </p>
            <p className="mt-[2px] size-[2px] rounded-full bg-white"></p>
            <p>10 GloWave</p>
          </div>
        </div>
        <p className="ml-[10px] text-xs font-medium text-lavenderGray">
          499€ par an
        </p>
      </div>

      <div className="mt-[30px] flex gap-[6px]">
        {tabs.map((tab) => (
          <ButtonActive
            key={tab.id}
            title={tab.label}
            isActive={activeTab === tab.id}
            onChangeTab={() => handleChangeTab(tab.id)}
          />
        ))}
      </div>
      <div className="mt-[30px]">
        {activeTab === "billing" ? <ModifyBilling /> : <Subscription />}
      </div>
    </div>
  );
};

export default BillingPage;
