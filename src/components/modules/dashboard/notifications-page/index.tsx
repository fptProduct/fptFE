import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { debounce } from "lodash";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";

// import ButtonAction from "../_components/button-action";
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
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const user = useUserStores((state) => state.user!);
  const { tier } = useMembershipStore();

  const currentTab = user.adminRole ? tabsAdmin : tabs;

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const queryTab = (queryParams.get("tab") as TabType) || null;
  const isValidTab = queryTab
    ? currentTab.some((t) => t.id === queryTab)
    : false;

  const [activeTab, setActiveTab] = useState<TabType>(
    isValidTab ? (queryTab as TabType) : currentTab[0].id,
  );

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const debouncedSearchHandler = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearch((value || "").trim());
      }, 400),
    [],
  );

  useEffect(() => {
    if (!queryTab || !isValidTab) {
      const params = new URLSearchParams(location.search);
      params.set("tab", currentTab[0].id);
      navigate(`?${params.toString()}`, { replace: true });
      setActiveTab(currentTab[0].id);
    }
  }, [queryTab, isValidTab, tabs, location.search]);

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
    if (tier === "FREE") {
      if (tab === "notification") {
        toast.error(
          "Votre forfait Free ne permet pas de créer des notifications. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
        );
      } else {
        toast.error(
          "Votre forfait Free ne permet pas de créer des modèles de notifications. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
        );
      }
      return;
    }

    if (tab === "notification" || tab === "news" || tab === "marketing") {
      navigate(`${RouteNames.NotificationPush}?tab=${tab}`);
    } else {
      navigate(`${RouteNames.NotificationModel}?tab=${tab}`);
    }
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Notification</p>
          <CommonButton
            variant="primary"
            className="z-40"
            onClick={handleRedirect(activeTab)}
          >
            <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
            <p className="hidden text-base md:block">Créer une notification</p>
            <p className="block text-base md:hidden">Créer</p>
          </CommonButton>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[393px] px-4 pb-20 pt-8 sm:max-w-[560px] md:px-0 lg:pb-5">
        <div className="input-gradient mx-auto flex h-[42px] w-max items-center gap-1 rounded-full border border-lightGray p-1">
          {currentTab.map((tab) => (
            <ButtonNavigate
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              isActive={activeTab === tab.id}
              className="h-[34px] border text-lavenderGray"
            >
              {tab.label}
            </ButtonNavigate>
          ))}
        </div>
        <form className="mt-[30px] flex justify-center gap-[10px]">
          <Controller
            control={control}
            name="search"
            render={({ field }) => (
              <BaseInput
                {...field}
                className="w-full md:w-[459px]"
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

          {/* <ButtonAction
            className="size-[38px]"
            icon={
              <AppIcon
                src="/assets/filter-icon.svg#id"
                width={14}
                height={14}
              />
            }
          /> */}
        </form>
        {user.adminRole ? (
          <div className="mt-[30px] w-full">
            {activeTab === "news" ? (
              <NewsNotification
                activeTab={activeTab}
                search={debouncedSearch}
              />
            ) : (
              <MarketingNotification
                activeTab={activeTab}
                search={debouncedSearch}
              />
            )}
          </div>
        ) : (
          <div className="mt-[30px] w-full">
            {activeTab === "notification" ? (
              <MesNotification activeTab={activeTab} search={debouncedSearch} />
            ) : (
              <ModelNotification
                activeTab={activeTab}
                search={debouncedSearch}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
