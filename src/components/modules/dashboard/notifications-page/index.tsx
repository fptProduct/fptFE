import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { debounce } from "lodash";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";
import { getValidatedUserRole, USER_ROLES } from "@/utils/get-role";

import ButtonAction from "../_components/button-action";
import ButtonNavigate from "../_components/button-navigate";
import NavBar from "../_components/navbar";

import MarketingNotification from "./marketing-notification";
import MesNotification from "./mes-notification";
import ModelNotification from "./model-notification";
import NewsNotification from "./news-notification";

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

export type TabType = "notification" | "model" | "news" | "marketing";

const tabs = [
  { id: "notification" as TabType, label: "Mes notifications" },
  { id: "model" as TabType, label: "Mes modèles" },
];

const tabsAdmin = [
  { id: "news" as TabType, label: "GloWave News" },
  { id: "marketing" as TabType, label: "Marketing" },
];
const NotificationsPage = () => {
  const { handleSubmit, control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const role = getValidatedUserRole();
  const currentTab = role === USER_ROLES.SUPER_ADMIN ? tabsAdmin : tabs;

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = (queryParams.get("tab") as TabType) || currentTab[0].id;
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const debouncedSearchHandler = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearch((value || "").trim());
      }, 400),
    [],
  );

  useEffect(() => {
    return () => {
      debouncedSearchHandler.cancel();
    };
  }, [debouncedSearchHandler]);

  const navigate = useNavigate();
  const handleTabChange = (tab: TabType) => {
    const queryParams = new URLSearchParams(location.search);
    queryParams.set("tab", tab);
    navigate(`${RouteNames.Notifications}?${queryParams.toString()}`, {
      replace: true,
    });
    setActiveTab(tab);
  };

  const handleRedirect = (tab: TabType) => () => {
    navigate(`${RouteNames.NotificationPush}?tab=${tab}`);
  };

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Notification</p>
          <CommonButton variant="primary" className="z-40">
            <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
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

      <div className="mx-auto max-w-[393px] px-4 pb-20 pt-8 sm:max-w-[560px] md:px-0 lg:pb-5">
        <div className="input-gradient mx-auto flex h-[42px] w-max items-center rounded-full border border-lightGray p-1">
          {currentTab.map((tab) => (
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
                    src="/assets/search-icon.svg#id"
                    width={18}
                    height={18}
                  />
                }
                onChange={(e) => {
                  field.onChange(e.target.value);
                  debouncedSearchHandler(e.target.value);
                }}
              />
            )}
          />

          <button type="submit">
            <ButtonAction
              icon={
                <AppIcon
                  src="/assets/filter-icon.svg#id"
                  width={14}
                  height={14}
                />
              }
            />
          </button>
        </form>
        {role === USER_ROLES.SUPER_ADMIN ? (
          <div className="mt-[30px] w-full">
            {activeTab === "news" ? (
              <NewsNotification activeTab={activeTab} />
            ) : (
              <MarketingNotification activeTab={activeTab} />
            )}
          </div>
        ) : (
          <div className="mt-[30px] w-full">
            {activeTab === "notification" ? (
              <MesNotification activeTab={activeTab} search={debouncedSearch} />
            ) : (
              <ModelNotification activeTab={activeTab} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
