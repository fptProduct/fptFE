import React, { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import debounce from "lodash/debounce";
import * as z from "zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";
import DeleteCard from "@/components/common/delete-card";
import LimitPopup from "@/components/common/limit-popup";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import ButtonNavigate from "@/components/modules/dashboard/_components/button-navigate";
import PackProgress from "@/components/modules/dashboard/_components/pack-progress";
import TeamList from "@/components/modules/dashboard/mes-gloWave/_components/team-list";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Delete from "@/assets/Delete.svg";
import Dilicate from "@/assets/Dulicate.svg";
// import Filter from "@/assets/filter-icon.svg";
import Logo from "@/assets/logo-icon.svg";
import Plus from "@/assets/plus-icon.svg";
import useCheckAdmin from "@/hooks/use-check-admin";
import useHandleError from "@/hooks/use-handle-error";
import useLimitCreateGlowave from "@/hooks/use-limit-create-glowave";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { GlowaveActions } from "@/services/glowave/actions";
import {
  GetGlowaveRequest,
  Glowave,
  GlowaveTemplates,
} from "@/services/glowave/types";
import { useMembershipStore } from "@/services/membership/stores";
import { useFieldDisabled } from "@/utils/disable-lock-role";

import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";

import MesGlowaves from "./_components/mes-glowaves";
import RestantDropdown from "./_components/restant-dropdown";
import SelectPopup from "./_components/select-popup";

const searchSchema = z.object({
  search: z.string(),
});

type FormValues = z.infer<typeof searchSchema>;
type TabType = "glowave" | "model";

const tabs = [
  { id: "glowave" as TabType, label: "GloWave Profile" },
  { id: "model" as TabType, label: "Mes modèles" },
];

const LIMIT = 9;
const IS_ONLINE = true;
const IS_OFFLINE = false;
const IS_PUBLISHED = true;

const MesGloWare = () => {
  const navigate = useNavigate();
  const { setGlowaves } = useMembershipStore();
  const handleError = useHandleError();

  const [glowaveOnline, setGlowaveOnline] = useState({
    data: [] as Glowave[],
    totalPages: 0,
  });
  const [glowaveOffline, setGlowaveOffline] = useState({
    data: [] as Glowave[],
    totalPages: 0,
  });
  const [isLoadingOnline, setIsLoadingOnline] = useState(false);
  const [isLoadingOffline, setIsLoadingOffline] = useState(false);

  // Pagination states
  const [currentPageOnline, setCurrentPageOnline] = useState(1);
  const [currentPageOffline, setCurrentPageOffline] = useState(1);

  const [glowaveTemplates, setGlowaveTemplates] = useState<GlowaveTemplates[]>(
    [],
  );
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(false);

  // Template pagination states
  const [currentPageTemplates, setCurrentPageTemplates] = useState(1);
  const [totalPagesTemplates, setTotalPagesTemplates] = useState(0);

  const { tier, totalGlowave, usedGlowave, getPackageName, fetchMembership } =
    useMembershipStore();
  const { isUser } = useFieldDisabled({});
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  const [showSelectionBar, setShowSelectionBar] = useState(false);
  const [isSelectPopupOpen, setIsSelectPopupOpen] = useState(false);
  const [isLimitCreateGlowavePopupOpen, setIsLimitCreateGlowavePopupOpen] =
    useState(false);
  const [
    isNotAllowedCreateModelPopupOpen,
    setIsNotAllowedCreateModelPopupOpen,
  ] = useState(false);

  const initialTab = (queryParams.get("tab") as TabType) || tabs[0].id;

  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  const [isShowSubscription, setIsShowSubscription] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const handleOpenDeleteCard = () => setIsOpenDeleteCard(true);
  const handleCloseDeleteCard = () => setIsOpenDeleteCard(false);

  const isAdminMode = useCheckAdmin();

  const isLimitCreateGlowave = useLimitCreateGlowave();

  const { control } = useForm<FormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      search: "",
    },
  });

  // Fetch glowaves (online/offline/templates)
  const fetchGlowaveOnline = async (q: string, page: number = 1) => {
    const dataRequest: GetGlowaveRequest = {
      limit: LIMIT,
      page,
      isPublished: IS_ONLINE,
      q,
    };
    try {
      setIsLoadingOnline(true);
      const res = await GlowaveActions.GetGlowave(dataRequest);
      setGlowaveOnline({
        data: res.payload.data,
        totalPages: Math.ceil(res.payload.total / LIMIT),
      });
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoadingOnline(false);
    }
  };

  const fetchGlowaveOffline = async (q: string, page: number = 1) => {
    const dataRequest: GetGlowaveRequest = {
      limit: LIMIT,
      page,
      isPublished: IS_OFFLINE,
      q,
    };
    try {
      setIsLoadingOffline(true);
      const res = await GlowaveActions.GetGlowave(dataRequest);
      setGlowaveOffline({
        data: res.payload.data,
        totalPages: Math.ceil(res.payload.total / LIMIT),
      });
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoadingOffline(false);
    }
  };

  const fetchGlowaveTemplates = async (q: string, page: number = 1) => {
    const dataRequest: GetGlowaveRequest = {
      limit: LIMIT,
      page,
      isPublished: IS_PUBLISHED,
      q,
    };
    try {
      setIsLoadingTemplates(true);
      const res = await GlowaveActions.GetGlowaveTemplates(dataRequest);
      setGlowaveTemplates(res.payload.data);
      setTotalPagesTemplates(Math.ceil(res.payload.total / LIMIT));
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoadingTemplates(false);
    }
  };

  // Debounced search
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        if (activeTab === "glowave") {
          setCurrentPageOnline(1);
          setCurrentPageOffline(1);
          fetchGlowaveOnline(value, 1);
          fetchGlowaveOffline(value, 1);
        } else {
          setCurrentPageTemplates(1);
          fetchGlowaveTemplates(value, 1);
        }
      }, 400),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeTab],
  );

  // Initial fetch on mount
  React.useEffect(() => {
    if (activeTab !== "glowave") return;
    setCurrentPageOnline(1);
    setCurrentPageOffline(1);
    fetchGlowaveOnline("", 1);
    fetchGlowaveOffline("", 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  // Model tab: wait for tier, then redirect or fetch templates
  React.useEffect(() => {
    if (activeTab !== "model") return;
    if (tier === null) return;
    if (tier === "FREE" || tier === "BASIC") {
      navigate(`${RouteNames.MesGloWave}?isNotAllowedCreateModel=true`);
      return;
    }
    setCurrentPageTemplates(1);
    fetchGlowaveTemplates("", 1);
  }, [activeTab, tier, navigate]);

  React.useEffect(() => {
    fetchMembership();
  }, []);

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("isLimitCreateGlowave") === "true") {
      setIsLimitCreateGlowavePopupOpen(true);
      params.delete("isLimitCreateGlowave");
      const qs = params.toString();
      navigate(qs ? `${RouteNames.MesGloWave}?${qs}` : RouteNames.MesGloWave, {
        replace: true,
      });
    }

    if (params.get("isNotAllowedCreateModel") === "true") {
      setIsNotAllowedCreateModelPopupOpen(true);
      params.delete("isNotAllowedCreateModel");
      setActiveTab("glowave");
      const qs2 = params.toString();
      navigate(
        qs2 ? `${RouteNames.MesGloWave}?${qs2}` : RouteNames.MesGloWave,
        { replace: true },
      );
    }
  }, [location.search, navigate]);

  // Delete Glowave
  const onDeleteSelected = async () => {
    if (selectedItems.length === 0) return;

    if (activeTab === "glowave") {
      try {
        const res = await GlowaveActions.DeleteGlowave({
          glowaveIds: selectedItems,
        });
        toast.success("Suppression réussie");
        setSelectedItems([]);
        setGlowaves(res.payload.usedGlowave, res.payload.totalGlowave);
        fetchGlowaveOnline("", 1);
        fetchGlowaveOffline("", 1);
        setCurrentPageOnline(1);
        setCurrentPageOffline(1);
      } catch (error) {
        handleError(error);
      }
    } else {
      try {
        await GlowaveActions.DeleteGlowaveTemplates({
          glowaveTemplateIds: selectedItems,
        });
        toast.success("Suppression réussie");
        setSelectedItems([]);
        fetchGlowaveTemplates("", 1);
        setCurrentPageTemplates(1);
      } catch (error) {
        handleError(error);
      }
    }
  };

  // Duplicate Glowaves
  const onDuplicateSelected = async () => {
    if (selectedItems.length === 0) return;

    if (activeTab === "glowave") {
      try {
        await GlowaveActions.DuplicateGlowave({
          glowaveIds: selectedItems,
        });
        toast.success("Duplication réussie");
        setSelectedItems([]);
        // fetchGlowaveOnline("", 1);
        fetchGlowaveOffline("", 1);
        // setCurrentPageOnline(1);
        setCurrentPageOffline(1);
      } catch (error) {
        handleError(error);
      }
    } else {
      // Duplicate templates
      try {
        await GlowaveActions.DuplicateGlowaveTemplates({
          glowaveTemplateIds: selectedItems,
        });
        toast.success("Modèle dupliqué avec succès");
        setSelectedItems([]);
        fetchGlowaveTemplates("", 1);
        setCurrentPageTemplates(1);
      } catch (error) {
        handleError(error);
      }
    }
  };

  const remaining = totalGlowave - usedGlowave;

  const handleTabChange = (tab: TabType) => {
    if (tab === "model" && (tier === "FREE" || tier === "BASIC")) {
      setIsNotAllowedCreateModelPopupOpen(true);
      return;
    }

    const queryParams = new URLSearchParams(location.search);
    queryParams.set("tab", tab);
    navigate(`${RouteNames.MesGloWave}?${queryParams.toString()}`, {
      replace: true,
    });
    setActiveTab(tab);
    setSelectedItems([]);
    fetchMembership();
  };

  const handleSelectAll = () => {
    if (activeTab === "glowave") {
      const allIds = [
        ...(glowaveOnline.data || []).map((g) => g._id),
        ...(glowaveOffline.data || []).map((g) => g._id),
      ];
      setSelectedItems((prev) => (prev.length === allIds.length ? [] : allIds));
    } else {
      const allIds = (glowaveTemplates || []).map((t) => t._id);
      setSelectedItems((prev) => (prev.length === allIds.length ? [] : allIds));
    }
  };

  const toggleSelect = (id: string) => {
    if (!showSelectionBar) setShowSelectionBar(true);
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  // Pagination handlers
  const onPageChangeOnline = (page: number) => {
    setCurrentPageOnline(page);
    // Get current search value from form
    const searchValue = control._formValues?.search || "";
    fetchGlowaveOnline(searchValue, page);
  };

  const onPageChangeOffline = (page: number) => {
    setCurrentPageOffline(page);
    // Get current search value from form
    const searchValue = control._formValues?.search || "";
    fetchGlowaveOffline(searchValue, page);
  };

  const onPageChangeTemplates = (page: number) => {
    setCurrentPageTemplates(page);
    // Get current search value from form
    const searchValue = control._formValues?.search || "";
    fetchGlowaveTemplates(searchValue, page);
  };

  useLockScroll(
    isSelectPopupOpen || isShowSubscription || isLimitCreateGlowavePopupOpen,
  );

  return (
    <div className="min-h-screen">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-lg font-semibold">GloWave Profile</p>
          <div className="flex items-center gap-3">
            {/* register member */}
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <CommonButton variant="secondary" className="hidden md:block">
                  <img
                    src={Logo}
                    alt="Glowave Logo"
                    className="size-4 brightness-0 invert filter"
                  />
                  <p>
                    En ligne : {usedGlowave}/{totalGlowave}
                  </p>
                </CommonButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="rounded-xl border-none bg-glassWhite p-0 backdrop-blur-[60px] backdrop-filter">
                <DropdownMenuItem className="p-0">
                  <RestantDropdown
                    current={remaining}
                    total={totalGlowave}
                    onManage={() => setIsShowSubscription(true)}
                  />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* button create */}
            <CommonButton
              variant="primary"
              className="z-40"
              disabled={isUser}
              onClick={() => {
                if (isLimitCreateGlowave) {
                  setIsLimitCreateGlowavePopupOpen(true);
                  return;
                }
                setIsSelectPopupOpen(true);
              }}
            >
              <img src={Plus} width={12} height={12} />
              <span className="text-base">Créer</span>
            </CommonButton>
          </div>
        </div>
      </NavBar>
      <div
        className={cn(
          "sticky left-0 right-0 top-[72px] z-20 block bg-darkButton p-4 lg:hidden",
          isAdminMode ? "top-[115px]" : "top-[72px]",
        )}
      >
        <PackProgress
          packageName={getPackageName()}
          total={totalGlowave}
          // onManage={() => setIsShowSubscription(true)}
        />
      </div>

      <SelectPopup
        isOpen={isSelectPopupOpen}
        onClose={() => setIsSelectPopupOpen(false)}
      />

      <LimitPopup
        title="Votre succès grandit !"
        isOpen={isLimitCreateGlowavePopupOpen}
        onClose={() => setIsLimitCreateGlowavePopupOpen(false)}
      >
        <div>
          <p>La limite de GloWave Profile de votre formule est atteinte.</p>
          <p>
            Faites évoluer votre offre et poursuivez le développement de votre
            réseau.
          </p>
        </div>
      </LimitPopup>

      <LimitPopup
        isOpen={isNotAllowedCreateModelPopupOpen}
        onClose={() => setIsNotAllowedCreateModelPopupOpen(false)}
      >
        <div>
          <p>La création de modèles est réservée à l'offre Business.</p>
          <p>Activez-la pour optimiser la gestion de vos GloWave.</p>
        </div>
      </LimitPopup>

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
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 flex h-full max-w-[1000px] flex-col gap-6 px-4 pb-20 md:mx-3 lg:mx-5 lg:pb-4 xl:mx-auto">
        {/* header button */}
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-1 rounded-full border border-lightGray p-1">
            {tabs.map((tab) => (
              <ButtonNavigate
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                isActive={activeTab === tab.id}
                className="w-full border text-lavenderGray"
              >
                {tab.label}
              </ButtonNavigate>
            ))}
          </div>
        </div>

        {/* Search and sort */}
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
                    onChange={(e) => {
                      field.onChange(e.target.value);
                      debouncedSearch(e.target.value);
                    }}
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
              {/* <ButtonAction
                icon={<img src={Filter} width={14} height={14} />}
                className="size-9"
              /> */}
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
                  <button
                    className="input-gradient input-border flex size-9 w-24 items-center justify-center rounded-xl border text-sm text-lavenderGray"
                    onClick={handleSelectAll}
                  >
                    Tout sélect
                  </button>
                  <p className="text-sm text-lavenderGray">
                    {selectedItems.length} items sélectionné
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <ButtonAction
              icon={<img src={Dilicate} width={14} height={14} />}
              className="size-9"
              disabled={selectedItems.length === 0}
              onClick={onDuplicateSelected}
            />
            <ButtonAction
              icon={<img src={Delete} width={14} height={14} />}
              className="size-9"
              disabled={selectedItems.length === 0}
              onClick={handleOpenDeleteCard}
            />
          </div>
        </div>

        {activeTab === "glowave" ? (
          <MesGlowaves
            selectionMode={showSelectionBar}
            selectedIds={selectedItems}
            onToggleSelect={toggleSelect}
            glowaveOnline={glowaveOnline.data}
            glowaveOffline={glowaveOffline.data}
            isLoadingOnline={isLoadingOnline}
            isLoadingOffline={isLoadingOffline}
            currentPageOnline={currentPageOnline}
            currentPageOffline={currentPageOffline}
            totalPagesOnline={glowaveOnline.totalPages}
            totalPagesOffline={glowaveOffline.totalPages}
            onPageChangeOnline={onPageChangeOnline}
            onPageChangeOffline={onPageChangeOffline}
          />
        ) : (
          <div className="mt-9">
            {tier === "PREMIUM" && (
              <TeamList
                glowaveTemplates={glowaveTemplates}
                isLoadingTemplates={isLoadingTemplates}
                selectionMode={showSelectionBar}
                selectedIds={selectedItems}
                onToggleSelect={toggleSelect}
                currentPage={currentPageTemplates}
                totalPages={totalPagesTemplates}
                onPageChange={onPageChangeTemplates}
              />
            )}
          </div>
        )}

        {/* Delete selected overlay */}
        <div
          className={
            isOpenDeleteCard
              ? "fixed inset-0 z-50 block"
              : "pointer-events-none fixed inset-0 z-50 hidden"
          }
          onClick={handleCloseDeleteCard}
        >
          <div className="fixed inset-0 bg-black/50" />
          <DeleteCard
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            title="Supprimer les éléments sélectionnés"
            onClose={handleCloseDeleteCard}
            handleDelete={onDeleteSelected}
          />
        </div>
      </div>
    </div>
  );
};

export default MesGloWare;
