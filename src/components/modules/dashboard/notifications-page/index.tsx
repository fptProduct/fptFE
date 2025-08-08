import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";

import ButtonAction from "../_components/button-action";
import ButtonNavigate from "../_components/button-navigate";
import NavBar from "../_components/navbar";

import MessNotification from "./mess-notification";
import ModelNotification from "./model-notification";

export type Card = {
  title: string;
  desc: string;
  code: string;
  quantity: number;
  subscribers: number;
  shipments?: number;
  clicks?: number;
  date?: string;
};

export type TabType = "notification" | "model";

const tabs = [
  { id: "notification" as TabType, label: "Mes notifications" },
  { id: "model" as TabType, label: "Mes modèles" },
];
const NotificationsPage = () => {
  const { handleSubmit, control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = (queryParams.get("tab") as TabType) || "notification";
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  const navigate = useNavigate();
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleRedirect = (tab: TabType) => () => {
    navigate(`${RouteNames.NotificationPush}?tab=${tab}`);
  };

  const onSubmit = (data: any) => {
    console.log(data);
  };

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    queryParams.set("tab", activeTab);
    navigate(`${RouteNames.Notifications}?${queryParams.toString()}`, {
      replace: true,
    });
  }, [activeTab, location.search, navigate]);

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Notification</p>
          <CommonButton variant="primary" className="z-40">
            <AppIcon src="/assets/plus-icon.svg" width={12} height={12} />
            <div
              onClick={handleRedirect(activeTab)}
              className="hidden text-base md:block"
            >
              Créer une notification
            </div>
            <div
              onClick={handleRedirect(activeTab)}
              className="block text-base md:hidden"
            >
              Créer
            </div>
          </CommonButton>
        </div>
      </NavBar>

      <div className="mx-auto mt-[72px] max-w-[393px] px-4 py-8 md:max-w-[560px] md:px-0">
        <div className="input-gradient mx-auto flex h-[42px] w-max items-center rounded-full border border-lightGray p-1">
          {tabs.map((tab) => (
            <ButtonNavigate
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              isActive={activeTab === tab.id}
              className="h-[34px] border"
            >
              {tab.label}
            </ButtonNavigate>
          ))}
        </div>
        <form
          className="mt-[30px] flex justify-center gap-[10px]"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Controller
            control={control}
            name="search"
            render={({ field }) => (
              <BaseInput
                {...field}
                className="h-[38px] w-full md:w-[459px]"
                placeholder="Rechercher"
                icon={
                  <AppIcon
                    src="/assets/search-icon.svg"
                    width={18}
                    height={18}
                  />
                }
              />
            )}
          />

          <button type="submit">
            <ButtonAction
              icon={
                <AppIcon src="/assets/filter-icon.svg" width={14} height={14} />
              }
            />
          </button>
        </form>
        <div className="mt-[30px] w-full">
          {activeTab === "notification" ? (
            <MessNotification activeTab={activeTab} />
          ) : (
            <ModelNotification activeTab={activeTab} />
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
