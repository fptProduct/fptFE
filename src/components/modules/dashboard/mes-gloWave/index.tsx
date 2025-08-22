import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import * as z from "zod";

import AppIcon from "@/components/app/app-icon";
import SubscriptionPricing from "@/components/app/popup-subcription/components/subscriptionPricing";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import ButtonNavigate from "@/components/modules/dashboard/_components/button-navigate";
import PackProgress from "@/components/modules/dashboard/_components/pack-progress";
import ListGlowave from "@/components/modules/dashboard/mes-gloWave/_components/list-glowave";
import TeamList from "@/components/modules/dashboard/mes-gloWave/_components/team-list";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Delete from "@/assets/Delete.svg";
import Dilicate from "@/assets/Dulicate.svg";
import Filter from "@/assets/filter-icon.svg";
import Logo from "@/assets/logo-icon.svg";
import Plus from "@/assets/plus-icon.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { SUBSCRIPTION_PLAN } from "@/services/app/constants";

import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";

import RestantDropdown from "./_components/restant-dropdown";
import SelectPopup from "./_components/select-popup";

const searchSchema = z.object({
  search: z.string(),
});

type FormValues = z.infer<typeof searchSchema>;
type TabType = "mes" | "modeles";

const MesGloWare = () => {
  const [showSelectionBar, setShowSelectionBar] = useState(false);
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [isSelectPopupOpen, setIsSelectPopupOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("mes");
  const [isShowSubscription, setIsShowSubscription] = useState(false);
  const [pricingPlan, setPricingPlan] = useState(SUBSCRIPTION_PLAN.MONTH);
  const [memberCount, setMemberCount] = useState(1);

  useLockScroll(isSelectPopupOpen || isShowSubscription);

  const { control } = useForm<FormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      search: "",
    },
  });

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const tabs = [
    { id: "mes" as TabType, label: "Mes GloWave" },
    { id: "modeles" as TabType, label: "Mes modèles" },
  ];

  return (
    <div className="min-h-screen">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Mes GloWave</p>
          <div className="flex items-center gap-3">
            {/* register member */}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger>
                <CommonButton variant="secondary" className="hidden md:block">
                  <img src={Logo} alt="Logo" className="size-4" />
                  <p>restanst: 3</p>
                </CommonButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-xl border-none bg-glassWhite p-0 backdrop-blur-[60px] backdrop-filter">
                <DropdownMenuLabel className="p-0">
                  <RestantDropdown
                    current={3}
                    total={10}
                    onManage={() => setIsShowSubscription(true)}
                  />
                </DropdownMenuLabel>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* button create */}
            <CommonButton
              variant="primary"
              className="z-40"
              onClick={() => setIsSelectPopupOpen(true)}
            >
              <img src={Plus} width={12} height={12} />
              <span className="text-base">Créer</span>
            </CommonButton>
          </div>
        </div>
      </NavBar>
      <div className="sticky left-0 right-0 top-[72px] z-20 block bg-darkButton p-4 lg:hidden">
        <PackProgress current={5} total={10} />
      </div>

      <SelectPopup
        isOpen={isSelectPopupOpen}
        onClose={() => setIsSelectPopupOpen(false)}
      />

      {/* Subscription Pricing Popup (Gérer) */}
      {isShowSubscription && (
        <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsShowSubscription(false)}
            style={{ zIndex: 51 }}
          />
          <div className="flex min-h-full items-center justify-center">
            <div
              className="filter-blur h-full rounded-xl bg-glassWhite px-6 py-6"
              onClick={(e) => e.stopPropagation()}
              style={{ zIndex: 52 }}
            >
              <div className="flex items-center justify-between">
                <p>Modification du pack</p>
                <CloseButton onClose={() => setIsShowSubscription(false)} />
              </div>
              <SubscriptionPricing
                setCheck={() => setIsShowSubscription(false)}
                pricingPlan={pricingPlan}
                setPricingPlan={setPricingPlan}
                memberCount={memberCount}
                setMemberCount={setMemberCount}
                className=""
              />
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 flex h-full max-w-[1000px] flex-col gap-6 px-4 pb-20 md:mx-3 lg:mx-5 lg:pb-4 xl:mx-auto">
        {/* header button */}
        <div className="flex items-center justify-center">
          <div className="flex items-center rounded-full border border-lightGray p-1">
            {tabs.map((tab) => (
              <ButtonNavigate
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                isActive={activeTab === tab.id}
                className="w-full"
              >
                {tab.label}
              </ButtonNavigate>
            ))}
          </div>
        </div>

        {/* Search and short */}
        <div className="mx-2 mb-4 flex flex-col gap-3 rounded-[18px] bg-lightGray p-3 md:mx-6 md:flex-row md:items-center md:justify-between md:p-3 lg:gap-0 xl:mx-[90px]">
          {/* Search + filter */}
          <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row md:items-center md:gap-4">
            <div className="relative flex w-full max-w-[500px] gap-2 md:w-auto md:max-w-none">
              <Controller
                control={control}
                name="search"
                render={({ field }) => (
                  <BaseInput
                    {...field}
                    className="h-[35px] w-full min-w-[150px] md:w-[250px]"
                    placeholder="Rechercher"
                    icon={
                      <AppIcon
                        src="/assets/search-icon.svg#id"
                        width={18}
                        height={18}
                      />
                    }
                  />
                )}
              />
              <ButtonAction
                icon={<img src={Filter} width={14} height={14} />}
                className="size-9"
              />
            </div>
          </div>
          {/* Action buttons */}
          <div className="flex w-full flex-row items-center justify-center gap-2 md:w-auto md:justify-end">
            <AnimatePresence mode="wait">
              {!showSelectionBar && (
                <motion.button
                  key="select"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="input-gradient input-border flex size-9 w-[71px] items-center justify-center rounded-xl border text-sm text-lavenderGray"
                  onClick={() => setShowSelectionBar(true)}
                >
                  Sélect.
                </motion.button>
              )}

              {showSelectionBar && (
                <motion.div
                  key="selectionBar"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-2"
                >
                  <button
                    className="input-border flex size-9 w-[71px] items-center justify-center rounded-xl border bg-white/10 text-sm text-lavenderGray"
                    onClick={() => setShowSelectionBar(false)}
                  >
                    Annuler
                  </button>
                  <button className="input-gradient input-border flex size-9 w-24 items-center justify-center rounded-xl border text-sm text-lavenderGray">
                    Tout sélect
                  </button>
                  <p className="text-sm text-lavenderGray">
                    1 items sélectionné
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <ButtonAction
              icon={<img src={Dilicate} width={14} height={14} />}
              className="size-9"
            />
            <ButtonAction
              icon={<img src={Delete} width={14} height={14} />}
              className="size-9"
            />
          </div>
        </div>

        {activeTab === "mes" ? (
          <div className="flex w-full flex-col gap-6 lg:mt-9">
            {/* Online */}
            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-medium text-lavenderGray">
                En ligne
              </h2>
              <ListGlowave type="online" />
            </div>

            {/* Offline*/}
            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-medium text-lavenderGray">
                Hors ligne
              </h2>
              <ListGlowave type="offline" />
            </div>
          </div>
        ) : (
          <div className="mt-9">
            <TeamList />
          </div>
        )}
      </div>
    </div>
  );
};

export default MesGloWare;
