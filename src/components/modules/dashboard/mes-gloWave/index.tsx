import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";

import ListGlowave from "../_components/list-glowave";
import { TeamList } from "../_components/team-card";

const searchSchema = z.object({
  search: z.string(),
});

type FormValues = z.infer<typeof searchSchema>;
type TabType = "mes" | "modeles";

const MesGloWare = () => {
  const navigate = useNavigate();
  const location = useLocation();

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

  return (
    <div className="dashboard-gradient min-h-screen">
      <div className="flex h-full flex-col gap-6 p-4 md:mx-3 lg:mx-5 xl:mx-32">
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
          <div className="relative mx-auto w-full max-w-[500px]">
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
                      src="/src/assets/search-icon"
                      width={18}
                      height={18}
                    />
                  }
                />
              )}
            />
          </div>
        </div>

        {activeTab === "mes" ? (
          <div className="flex w-full flex-col gap-6">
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
          <TeamList />
        )}
      </div>
    </div>
  );
};

export default MesGloWare;
