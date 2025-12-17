import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { closestCenter, DndContext } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import AppIcon from "@/components/app/app-icon";
import SocialMediaItem from "@/components/app/popup-gen-me/components/social-media-item";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";

import LockIcon from "@/assets/lock-red.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { WidgetStatistics } from "@/services/dashboard/types";
import { IconActions } from "@/services/icon/actions";
import { type Icon } from "@/services/icon/types";
import { useMembershipStore } from "@/services/membership/stores";
import { handleError } from "@/utils";
import { useFieldDisabled } from "@/utils/disable-lock-role";
import { searchItems } from "@/utils/filter-search";

import AddSocial from "./add-social";
import PersonalWidget from "./personal-widget";
import SelectPicture from "./personal-widget-pdf";
import PopupAddUtilitiesWidget from "./popup-add-utilities-widget";
import SortableWidgetCard from "./sortable-widget-card";
import { type WidgetItem } from "./types";
import UpdatePersonalWidget from "./update-personal-widget";

// Replaced static SOCIAL_MEDIA with API-driven list

interface WidgetProps {
  profileMode?: "glowave" | "model";
  widgetStatsMap: Map<string, Omit<WidgetStatistics, "data">>;
  widgets: WidgetItem[];
  setSavedWidgets: React.Dispatch<React.SetStateAction<WidgetItem[]>>;
  // Lock state props
  lockStates?: {
    widgets: boolean;
  };
  onLockToggle?: () => void;
  onUnlockWidgets?: () => void;
}
const WidgetPage = ({
  widgetStatsMap,
  profileMode,
  widgets,
  setSavedWidgets,
  lockStates = { widgets: false },
  onLockToggle,
  onUnlockWidgets,
}: WidgetProps) => {
  const { control } = useForm();
  const [selected, setSelected] = useState<string | null>(null);
  const [showCard, setShowCard] = useState(false);
  const [showPersonalWidget, setShowPersonalWidget] = useState(false);
  const [showAddSocial, setShowAddSocial] = useState(false);
  const [showCustomWidget, setShowCustomWidget] = useState(false);
  const isModel = profileMode === "model";
  const [selectedSocialMedia, setSelectedSocialMedia] = useState<{
    icon: string;
    name: string;
    image: string;
  } | null>(null);
  const [icons, setIcons] = useState<Icon[]>([]);
  const [customIcons, setCustomIcons] = useState<Icon[]>([]);
  // Use widgets and setWidgets from props, not local state
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [isPdfWidget, setIsPdfWidget] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
  const [editingWidget, setEditingWidget] = useState<WidgetItem | null>(null);
  const [search, setSearch] = useState("");
  const { isFieldDisabled, isLockIconDisabled } = useFieldDisabled(lockStates);
  const { tier } = useMembershipStore();
  const prevWidgetsRef = useRef<WidgetItem[]>(widgets);
  const isSyncingFromMainRef = useRef(false);
  const prevLockStateRef = useRef(lockStates.widgets);

  useLockScroll(showPopup || showEditPopup);

  // Sync widgets lock state when main lock is toggled (only for model mode)
  useEffect(() => {
    if (!isModel) return;

    if (lockStates.widgets) {
      isSyncingFromMainRef.current = true;
      setSavedWidgets((prev) =>
        prev.map((widget) => ({ ...widget, isLocked: true })),
      );
      requestAnimationFrame(() => {
        isSyncingFromMainRef.current = false;
      });
    } else if (!lockStates.widgets && prevLockStateRef.current) {
      // When unlocking main widget, if all widgets are locked, unlock them all
      isSyncingFromMainRef.current = true;
      setSavedWidgets((prev) => {
        const allLocked = prev.every((widget) => widget.isLocked);
        if (allLocked) {
          return prev.map((widget) => ({ ...widget, isLocked: false }));
        }
        return prev;
      });
      requestAnimationFrame(() => {
        isSyncingFromMainRef.current = false;
      });
    }
    prevLockStateRef.current = lockStates.widgets;
  }, [lockStates.widgets, setSavedWidgets, isModel]);

  // Sync main widget lock state based on child widgets (only for model mode)
  useEffect(() => {
    if (!isModel) {
      prevWidgetsRef.current = widgets;
      return;
    }

    if (isSyncingFromMainRef.current) {
      prevWidgetsRef.current = widgets;
      return;
    }

    if (widgets.length === 0) return;

    const prevHasUnlocked = prevWidgetsRef.current.some(
      (widget) => !widget.isLocked,
    );
    const currentHasUnlocked = widgets.some((widget) => !widget.isLocked);

    // Unlock main widget if any widget is unlocked by user action
    if (
      !prevHasUnlocked &&
      currentHasUnlocked &&
      lockStates.widgets
    ) {
      onUnlockWidgets?.();
    }

    prevWidgetsRef.current = widgets;
  }, [widgets, lockStates.widgets, onUnlockWidgets, onLockToggle, isModel]);

  // Fetch icons from API
  useEffect(() => {
    const fetchIcons = async () => {
      try {
        const res = await IconActions.GetListIcon();
        setIcons(res.payload);
      } catch (err) {
        handleError(err);
      }
    };
    fetchIcons();
  }, []);

  // Fetch custom icons from API (only once)
  useEffect(() => {
    const fetchCustomIcons = async () => {
      try {
        const res = await IconActions.GetListIcon(false);
        setCustomIcons(res.payload);
      } catch (err) {
        handleError(err);
      }
    };
    fetchCustomIcons();
  }, []);

  //user click social media item
  const handleSelect = (itemName: string) => {
    setSelected(itemName); //save name social media choice
    const selectedItem = icons.find((item) => item.name === itemName);
    if (selectedItem) {
      setSelectedSocialMedia({
        icon: selectedItem._id,
        name: selectedItem.name,
        image: selectedItem.image,
      });
      setIsPdfWidget(selectedItem.name === "PDF");
      if (selectedItem.name === "PDF") {
        setShowPersonalWidget(true);
      } else {
        setShowAddSocial(true);
      }
    }
  };

  const handleBackToCard = () => {
    setShowPersonalWidget(false);
    setShowAddSocial(false);
    setShowCustomWidget(false);
    setSelectedSocialMedia(null);
    setSelected(null);
  };

  const handleBackToRoot = () => {
    setShowPersonalWidget(false);
    setShowAddSocial(false);
    setShowCustomWidget(false);
    setSelectedSocialMedia(null);
    setShowCard(false);
    setSelected(null);
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -90, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 90, behavior: "smooth" });
    }
  };

  const handleSocialMediaSelectFromPopup = (social: {
    icon: string;
    name: string;
    image: string;
  }) => {
    setSelectedSocialMedia({
      icon: social.icon,
      name: social.name,
      image: social.image,
    });
    if (social.name === "PDF") {
      setIsPdfWidget(true);
      setShowPersonalWidget(true);
    } else {
      setShowAddSocial(true);
    }
    setShowPopup(false);
  };

  const handleWidgetAdded = (widget: WidgetItem) => {
    const localId = widget._id ?? crypto.randomUUID();

    setSavedWidgets((prev) => {
      const newPosition = prev.length;
      return [...prev, { ...widget, _id: localId, position: newPosition }];
    });
  };

  const handleWidgetDeleted = (index: number) => {
    setSavedWidgets((prev) => prev.filter((_, i) => i !== index));
  };

  const handleWidgetEdit = (widget: WidgetItem) => {
    setEditingWidget(widget);
    const iconInfo = icons.find((i) => i._id === widget.icon);
    const isPdf = iconInfo?.name?.toLowerCase() === "pdf";

    if (isPdf) {
      setIsPdfWidget(true);
      setShowPersonalWidget(true);
    } else {
      setShowEditPopup(true);
    }
  };

  const handleWidgetUpdated = (updatedWidget: WidgetItem) => {
    setSavedWidgets((prev) =>
      prev.map((widget) =>
        widget._id === updatedWidget._id
          ? { ...widget, ...updatedWidget }
          : widget,
      ),
    );
  };

  const handleWidgetToggleLock = (targetIndex: number) => {
    setSavedWidgets((prev) => {
      const sorted = [...prev].sort(
        (a, b) => (a.position ?? 0) - (b.position ?? 0),
      );
      return sorted.map((widget, index) => {
        if (index === targetIndex) {
          return {
            ...widget,
            isLocked: !widget.isLocked,
          };
        }
        return widget;
      });
    });
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setSavedWidgets((items) => {
        const sorted = [...items].sort(
          (a, b) => (a.position ?? 0) - (b.position ?? 0),
        );
        const oldIndex = sorted.findIndex((_, i) => i === active.id);
        const newIndex = sorted.findIndex((_, i) => i === over.id);
        const moved = arrayMove(sorted, oldIndex, newIndex);
        // Update position sau khi move
        return moved.map((item, idx) => ({
          ...item,
          position: idx,
        }));
      });
    }
  };

  if (showPersonalWidget) {
    return isPdfWidget ? (
      <SelectPicture
        mode={editingWidget ? "edit" : "create"}
        initialTitle={editingWidget?.name}
        initialUrl={editingWidget?.url}
        initialId={editingWidget?._id}
        onBackToCard={handleBackToCard}
        onBackToRoot={handleBackToRoot}
        onWidgetAdded={handleWidgetAdded}
        onUpdate={handleWidgetUpdated}
      />
    ) : (
      <PersonalWidget
        selectedSocialMedia={selectedSocialMedia}
        customIcons={customIcons}
        onBackToCard={handleBackToCard}
        onBackToRoot={handleBackToRoot}
        onWidgetAdded={handleWidgetAdded}
      />
    );
  }

  if (showAddSocial) {
    return (
      <AddSocial
        selectedSocialMedia={selectedSocialMedia}
        onBackToRoot={handleBackToRoot}
        onWidgetAdded={handleWidgetAdded}
        onBackToCard={handleBackToCard}
      />
    );
  }

  if (showCustomWidget) {
    return (
      <PersonalWidget
        selectedSocialMedia={null}
        customIcons={customIcons}
        onBackToCard={handleBackToCard}
        onBackToRoot={handleBackToRoot}
        onWidgetAdded={handleWidgetAdded}
      />
    );
  }

  const filteredItems = searchItems(
    icons.map((i) => ({ icon: i.image, name: i.name })),
    search,
  );

  const onAddWidget = () => {
    if (tier === "FREE" && widgets.length === 3) {
      toast.error(
        "Votre forfait Free permet uniquement 3 widgets. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return false;
    }

    if (tier === "BASIC" && widgets.length === 5) {
      toast.error(
        "Votre forfait Basic permet uniquement 5 widgets. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return false;
    }
    return !isFieldDisabled("widgets") && setShowCard(true);
  };

  return (
    <>
      <div className="relative transition-all duration-500">
        {/* Form */}
        <div
          className={cn(
            (isModel || lockStates.widgets) && "rounded-xl bg-lightGray p-3",
            (isFieldDisabled("widgets") || (!isModel && lockStates.widgets)) &&
              "cursor-not-allowed",
          )}
        >
          {(isModel || lockStates.widgets) && (
            <div className="flex w-full justify-end">
              <button
                onClick={() => onLockToggle?.()}
                disabled={
                  isLockIconDisabled || (!isModel && lockStates.widgets)
                }
                className={cn(
                  (isLockIconDisabled || (!isModel && lockStates.widgets)) &&
                    "cursor-not-allowed",
                )}
              >
                <img
                  src={lockStates.widgets ? LockIcon : UnlockIcon}
                  alt={lockStates.widgets ? "lock" : "unlock"}
                  className={cn(
                    "rounded-sm p-[5px] transition-colors",
                    lockStates.widgets ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <div
            className={cn(
              "mt-3 w-full transition-opacity duration-500 ease-in-out",
              showCard ? "pointer-events-none opacity-0" : "opacity-100",
              (isFieldDisabled("widgets") ||
                (!isModel && lockStates.widgets)) &&
                "cursor-not-allowed",
            )}
          >
            <CommonButton
              className="w-full"
              onClick={onAddWidget}
              disabled={
                isFieldDisabled("widgets") || (!isModel && lockStates.widgets)
              }
            >
              <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
              <span>Ajouter</span>
            </CommonButton>
          </div>

          {/* Card */}
          {showCard && (
            <div className="input-border background-calendar w-full rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter transition-opacity duration-500 ease-in-out">
              <div className="flex items-center justify-between">
                <p className="text-base font-medium leading-[100%]">
                  Ajouter vos widgets
                </p>
                <button
                  className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
                  onClick={() => {
                    setShowCard(false);
                    setSelected(null);
                  }}
                >
                  <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
                </button>
              </div>

              <div className="my-[25px] w-full">
                <Controller
                  control={control}
                  name="search"
                  render={({ field }) => (
                    <BaseInput
                      {...field}
                      onChange={(e) => {
                        field.onChange(e);
                        setSearch(e.target.value);
                      }}
                      className="h-[38px]"
                      placeholder="Rechercher"
                      disabled={isFieldDisabled("widgets")}
                      isShowClear={!isFieldDisabled("widgets")}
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
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <p className="text-base font-medium leading-[100%]">
                    Widget prédéfini
                  </p>
                  <div className="flex items-center gap-2">
                    <button onClick={scrollLeft}>
                      <AppIcon
                        src="/assets/arrow-left-1.svg#id"
                        width={9}
                        height={7}
                      />
                    </button>
                    <button onClick={scrollRight}>
                      <AppIcon
                        src="/assets/arrow-right-1.svg#id"
                        width={9}
                        height={7}
                      />
                    </button>
                  </div>
                </div>

                <div
                  ref={scrollRef}
                  className="no-scrollbar my-3 flex w-full gap-3 overflow-x-auto whitespace-nowrap pb-2"
                >
                  {filteredItems.map((item, index) => (
                    <div
                      key={index}
                      onClick={() =>
                        !isFieldDisabled("widgets") && handleSelect(item.name)
                      }
                      className={cn(
                        "flex min-w-[80px] flex-col items-center",
                        isFieldDisabled("widgets") &&
                          "cursor-not-allowed opacity-50",
                      )}
                    >
                      <SocialMediaItem
                        icon={item.icon}
                        className={cn(
                          "card-social h-20 w-20 shrink-0 cursor-pointer border border-transparent text-lavenderGray transition-all duration-300 ease-in-out hover:border-blueViolet",
                          selected === item.name &&
                            "border-2 border-blueViolet",
                        )}
                      />
                      <span className="mt-[5px] text-center text-xs font-medium text-lavenderGray">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className={cn(
                    "flex items-center justify-end gap-1",
                    isFieldDisabled("widgets")
                      ? "cursor-not-allowed opacity-50"
                      : "cursor-pointer",
                  )}
                  onClick={() =>
                    !isFieldDisabled("widgets") && setShowPopup(true)
                  }
                >
                  <p className="text-sm font-medium text-lightPurple">
                    Voir tous les widgets
                  </p>
                  <AppIcon
                    src="/assets/chevron-right-purple.svg#id"
                    width={7}
                    height={14}
                  />
                </div>

                <div className="mt-[30px]">
                  <p className="text-base font-medium leading-[100%]">
                    Widget personnalisé
                  </p>

                  <CommonButton
                    variant="secondary"
                    className="mt-3 w-full"
                    onClick={() =>
                      !isFieldDisabled("widgets") && setShowCustomWidget(true)
                    }
                    disabled={isFieldDisabled("widgets")}
                  >
                    <div className="flex items-center gap-1 text-lavenderGray">
                      <AppIcon
                        src="/assets/pencil-icon.svg#id"
                        width={18}
                        height={18}
                      />
                      <span>Créer votre widget</span>
                    </div>
                  </CommonButton>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="relative z-10 w-[90%] max-w-[800px]">
            <PopupAddUtilitiesWidget
              onClose={() => setShowPopup(false)}
              icons={icons}
              onSocialMediaSelect={handleSocialMediaSelectFromPopup}
            />
          </div>
        </div>
      )}

      {/* Saved Widgets */}
      {widgets.length > 0 && (
        <div
          className={cn(
            isFieldDisabled("widgets") && "cursor-not-allowed opacity-50",
          )}
        >
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={isFieldDisabled("widgets") ? () => {} : handleDragEnd}
          >
            <SortableContext
              items={widgets.map((_, i) => i)}
              strategy={verticalListSortingStrategy}
            >
              <div
                className={cn(
                  "mb-16 mt-6 space-y-4 sm:mb-0",
                  isDeletePopupOpen && "pointer-events-none",
                )}
              >
                {[...widgets]
                  .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
                  .map((widget, index) => (
                    <SortableWidgetCard
                      key={index}
                      id={index}
                      widget={{
                        icon: widget.icon,
                        nameIcon: widget.nameIcon,
                        name: widget.name,
                        url: widget.url,
                        image: widget.image,
                        _id: widget._id,
                        totalViews:
                          widgetStatsMap.get(widget._id as string)?.visit ?? 0,
                        isShowTotalViews: tier === "PREMIUM",
                        isLocked: widget.isLocked,
                      }}
                      disableDrag={isDeletePopupOpen}
                      onToggleDeletePopup={setIsDeletePopupOpen}
                      onDelete={() =>
                        !isFieldDisabled("widgets") &&
                        handleWidgetDeleted(index)
                      }
                      onEdit={
                        isFieldDisabled("widgets")
                          ? undefined
                          : handleWidgetEdit
                      }
                      onToggleLock={
                        isFieldDisabled("widgets")
                          ? undefined
                          : () => handleWidgetToggleLock(index)
                      }
                      disabled={
                        isFieldDisabled("widgets") ||
                        (!isModel && widget.isLocked)
                      }
                      isModel={isModel}
                    />
                  ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      )}

      {/* Empty state - only show when no widgets and card is not shown */}
      {widgets.length === 0 && (
        <div className="mb-16 mt-6 flex flex-col items-center justify-center sm:mb-0">
          <AppIcon
            src="/assets/logo.svg#id"
            width={70}
            height={70}
            className="mt-4"
          />
          <p className="text-md mt-2 font-medium text-lavenderGray">
            Ajouter vos widgets
          </p>
        </div>
      )}

      {showEditPopup && editingWidget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="relative z-10 w-[600px] max-w-[600px]">
            <UpdatePersonalWidget
              widget={editingWidget}
              customIcons={customIcons}
              onClose={() => {
                setShowEditPopup(false);
                setEditingWidget(null);
              }}
              onUpdate={handleWidgetUpdated}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default WidgetPage;
