import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import ListGlowave from "@/components/modules/dashboard/mes-gloWave/_components/list-glowave";
import TeamList from "@/components/modules/dashboard/mes-gloWave/_components/team-list";

import Delete from "@/assets/Delete.svg";
import Dilicate from "@/assets/Dulicate.svg";
import Filter from "@/assets/filter-icon.svg";
import Plus from "@/assets/plus-icon.svg";
import { cn } from "@/lib/utils";

import ButtonAction from "../_components/button-action";
import InputCheckbox from "../_components/input-checkbox";
import NavBar from "../_components/navbar";

// import ListGlowave from "./_components/list-glowave";
// import TeamList from "./_components/team-list";

const searchSchema = z.object({
  search: z.string(),
});

type FormValues = z.infer<typeof searchSchema>;
type TabType = "mes" | "modeles";

const MesGloWare = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isCollapsed, setIsCollapsed } = useDashboard();

  // Get initial tab from URL or default to "mes"
  const initialTab = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");
    return (tab === "mes" || tab === "modeles" ? tab : "mes") as TabType;
  }, [location.search]);

  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  // Update URL when tab changes
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    navigate(`?tab=${tab}`, { replace: true });
  };

  const { control } = useForm<FormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      search: "",
    },
  });

  // Thêm state cho checkbox tổng
  const [isAllChecked, setIsAllChecked] = useState(false);

  return (
    <div className="min-h-screen">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="ml-[10px] flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Mes GloWave</p>
          <CommonButton variant="primary" className="z-40">
            <img src={Plus} width={12} height={12} />
            <span className="text-base">Créer</span>
          </CommonButton>
        </div>
      </NavBar>
      <div className="mt-8 flex h-full flex-col gap-6 p-4 py-[72px] md:mx-3 lg:mx-5 xl:mx-32">
        {/* header button */}
        <div className="flex items-center justify-center">
          <div className="flex items-center rounded-full border-2 border-lightGray p-1">
            <button
              onClick={() => handleTabChange("mes")}
              className={cn(
                "rounded-full border-2 px-2 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none md:px-3 md:py-[6px] md:text-base",
                activeTab === "mes"
                  ? "border-lightGray bg-lightGray text-white"
                  : "border-transparent bg-transparent text-lavenderGray",
              )}
            >
              Mes GloWave
            </button>
            <button
              onClick={() => handleTabChange("modeles")}
              className={cn(
                "rounded-full border-2 px-2 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none md:px-3 md:py-[6px] md:text-base",
                activeTab === "modeles"
                  ? "border-lightGray bg-lightGray text-white"
                  : "border-transparent bg-transparent text-lavenderGray",
              )}
            >
              Mes modèles
            </button>
          </div>
        </div>

        {/* Search and short */}
        <div className="flex flex-col gap-4">
          <div className="relative mx-auto flex w-full max-w-[500px] gap-[10px]">
            <Controller
              control={control}
              name="search"
              render={({ field }) => (
                <BaseInput
                  {...field}
                  className="h-[38px] w-[459px]"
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
            <ButtonAction
              icon={<img src={Filter} width={14} height={14} />}
              className=""
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-5">
          <div className="flex gap-2">
            <ButtonAction
              icon={<img src={Dilicate} width={14} height={14} />}
              className="size-6 rounded-[6px]"
            />
            <ButtonAction
              icon={<img src={Delete} width={14} height={14} />}
              className="size-6 rounded-[6px]"
            />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-textMeglowave">
              Tout cocher
            </p>
            <InputCheckbox
              checked={isAllChecked}
              onChange={setIsAllChecked}
              size="sm"
            />
          </div>
        </div>
        {activeTab === "mes" ? (
          <div className="mt-9 flex w-full flex-col gap-6">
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
