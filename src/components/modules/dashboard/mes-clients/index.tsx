import { useState } from "react";

import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import { DateRangePicker } from "@/components/ui/date-range-picker";

import ButtonNavigate from "../_components/button-navigate";
import NavBar from "../_components/navbar";

import ClientPaymentItem from "./client-payment-item";
import UserExpiryInformationCard from "./user-expiry-information-card";
import WalletCardMesClient from "./wallet-card-mes-client";

type TabType = "trial" | "payment";

const IN_PROGRESS = [
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 14 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 10 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 7 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 3 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expired 1 day ago",
    statusColor: "red",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expired 8 days ago",
    statusColor: "red",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expired 30 days ago",
    statusColor: "red",
  },
];

const IN_PROGRESS_CLIENTS = [
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Pack 10 / mois",
    price: "25,00€",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Carte PVC 1 ex",
    price: "25,00€",
  },
];

const HISTORY_CLIENTS = [
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Pack 10 / mois",
    price: "49,90€",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Carte PVC 1 ex",
    price: "10,00€",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Pack 50 / an",
    price: "849,50€",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Pack 2 / an",
    price: "74,50€",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Pack 10 / mois",
    price: "49,90€",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    birthday: "24/06/2025",
    code: "GWC-846964968",
    packagePayment: "Carte PVC 20 ex",
    price: "200,00€",
  },
];

const tabs = [
  { id: "trial" as TabType, label: "Période d’essai" },
  { id: "payment" as TabType, label: "Mes paiements" },
];

const fromDefault = new Date(
  new Date().setDate(new Date().getDate() - 7),
).toISOString();

const toDefault = new Date().toISOString();

const MesClients = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [activeTab, setActiveTab] = useState<TabType>("trial");
  const [selectedDateRange, setSelectedDateRange] = useState({
    from: fromDefault,
    to: toDefault,
  });

  console.log("selectedDateRange", {
    fromFormatted: new Date(selectedDateRange.from).toLocaleDateString("fr-FR"),
    toFormatted: new Date(selectedDateRange.to).toLocaleDateString("fr-FR"),
  });

  const handleDateRangeChange = (
    from: Date | undefined,
    to: Date | undefined,
  ) => {
    if (from && to) {
      const newDateRange = {
        from: from.toISOString(),
        to: to.toISOString(),
      };

      setSelectedDateRange(newDateRange);
    }
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  return (
    <>
      {/* Navbar */}
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Mes clients</p>
          <CommonButton variant="primary">
            <div className="text-white">
              <img src="/assets/link-icon.svg" alt="link" />
            </div>
            Lien d’affiliation
          </CommonButton>
        </div>
      </NavBar>
      {/* Main Content */}
      <div className="mx-auto mt-[72px] max-w-[393px] px-4 py-8 md:max-w-[560px] md:px-0">
        {/* Button Navigate */}
        <div className="mx-auto flex h-[42px] w-[295px] items-center rounded-full border-2 border-lightGray p-1">
          {tabs.map((tab) => (
            <ButtonNavigate
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              isActive={activeTab === tab.id}
              className="h-[34px] w-full"
            >
              {tab.label}
            </ButtonNavigate>
          ))}
        </div>
        {activeTab === "trial" ? (
          <>
            {/* Wallet Card Mes Client */}
            <WalletCardMesClient />
            {/* User Expiry Information Cards */}
            <div className="mb-16 space-y-3">
              {IN_PROGRESS.map((item, index) => (
                <UserExpiryInformationCard
                  key={index}
                  avatar={item.avatar}
                  name={item.name}
                  birthday={item.expirationDate}
                  code={item.gwc}
                  expire={item.status}
                  statusColor={item.statusColor as "orange" | "red"}
                />
              ))}
            </div>
          </>
        ) : (
          // IN_PROGRESS
          <>
            {/* Wallet Card Mes Client */}
            <WalletCardMesClient />
            <h2 className="mb-[15px] text-base font-medium text-lavenderGray">
              En cours
            </h2>
            <div className="mb-[30px] space-y-3">
              {IN_PROGRESS_CLIENTS.map((item, index) => (
                <ClientPaymentItem
                  key={index}
                  avatar={item.avatar}
                  name={item.name}
                  birthday={item.birthday}
                  code={item.code}
                  packagePayment={item.packagePayment}
                  price={item.price}
                  type="inprogress"
                />
              ))}
            </div>
            <h2 className="text-base font-medium text-lavenderGray">
              Historique
            </h2>
            <div className="my-[15px] flex items-center justify-between">
              <DateRangePicker
                onUpdate={(values) => {
                  handleDateRangeChange(values.range.from, values.range.to);
                }}
                initialDateFrom={fromDefault}
                initialDateTo={toDefault}
                align="start"
              />
              <p className="pr-4 text-end text-lg font-semibold text-Green">
                589,89€
              </p>
            </div>
            <div className="mb-16 space-y-3">
              {HISTORY_CLIENTS.map((item, index) => (
                <ClientPaymentItem
                  key={index}
                  avatar={item.avatar}
                  name={item.name}
                  birthday={item.birthday}
                  code={item.code}
                  packagePayment={item.packagePayment}
                  price={item.price}
                  type="history"
                />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default MesClients;
