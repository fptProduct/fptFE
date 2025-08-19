import { useState } from "react";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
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
import { searchItems } from "@/utils/filter-search";

import AddSocial from "./add-social";
import PersonalWidget from "./personal-widget";
import SelectPicture from "./personal-widget-pdf";
import PopupAddUtilitiesWidget from "./popup-add-utilities-widget";
import SortableWidgetCard from "./sortable-widget-card";
import UpdatePersonalWidget from "./update-personal-widget";

const SOCIAL_MEDIA = [
  { icon: "/assets/pdf-icon.svg#id", name: "PDF" },
  { icon: "/assets/instagram-icon.svg#id", name: "Instagram" },
  { icon: "/assets/facebook-icon.svg#id", name: "Facebook" },
  { icon: "/assets/calendly-icon.svg#id", name: "Calendly" },
  { icon: "/assets/uber-eats-icon.svg#id", name: "Uber Eats" },
  { icon: "/assets/youtube-icon.svg#id", name: "Youtube" },
  { icon: "/assets/x-icon.svg#id", name: "X" },
  { icon: "/assets/snapchat-icon.svg#id", name: "Snapchat" },
  { icon: "/assets/linkedin-icon.svg#id", name: "Linkedin" },
  { icon: "/assets/discord-icon.svg#id", name: "Discord" },
  { icon: "/assets/thread-icon.svg#id", name: "Threads" },
  { icon: "/assets/planity-icon.svg#id", name: "Planity" },
  { icon: "/assets/tiktok-icon.svg#id", name: "TikTok" },
  { icon: "/assets/aibnb-icon.svg#id", name: "Airbnb" },
  { icon: "/assets/avis-google-icon.svg#id", name: "Avis Google" },
  { icon: "/assets/whatsapp-icon.svg#id", name: "WhatsApp" },
  { icon: "/assets/pinterest-icon.svg#id", name: "Pinterest" },
  { icon: "/assets/teams-icon.svg#id", name: "Teams" },
  { icon: "/assets/slack-icon.svg#id", name: "Slack" },
  { icon: "/assets/doctolib-icon.svg#id", name: "Doctolib" },
  { icon: "/assets/simplybook-icon.svg#id", name: "SimplyBook" },
  { icon: "/assets/google-agenda-icon.svg#id", name: "Google Agenda" },
  { icon: "/assets/bien-ici-icon.svg#id", name: "Bien ici" },
  { icon: "/assets/se-loger-icon.svg#id", name: "Se Loger" },
  { icon: "/assets/booking-icon.svg#id", name: "Booking" },
  { icon: "/assets/deliveroo-icon.svg#id", name: "Deliveroo" },
  { icon: "/assets/just-eat-icon.svg#id", name: "Just Eat" },
  { icon: "/assets/the-fork-icon.svg#id", name: "The Fork" },
  { icon: "/assets/trustpilot-icon.svg#id", name: "Trustpilot" },
  { icon: "/assets/telephone-icon.svg#id", name: "Téléphone" },
  { icon: "/assets/mail-icon.svg#id", name: "Mail" },
  { icon: "/assets/google-maps-icon.svg#id", name: "Google Maps" },
  { icon: "/assets/app-store-icon.svg#id", name: "App Store" },
  { icon: "/assets/google-play-icon.svg#id", name: "Google Play" },
  { icon: "/assets/dropbox-icon.svg#id", name: "Dropbox" },
  { icon: "/assets/google-drive-icon.svg#id", name: "Google drive" },
];

interface WidgetProps {
  profileMode?: "glowave" | "module";
  isEditMode?: boolean;
  widgets: Array<{
    icon: string;
    name: string;
    url: string;
  }>;
  setSavedWidgets: React.Dispatch<
    React.SetStateAction<Array<{ icon: string; name: string; url: string }>>
  >;
}
const WidgetPage = ({
  profileMode,
  isEditMode = false,
  widgets,
  setSavedWidgets,
}: WidgetProps) => {
  const { control } = useForm();
  const [selected, setSelected] = useState<string | null>(null);
  const [showCard, setShowCard] = useState(false);
  const [showPersonalWidget, setShowPersonalWidget] = useState(false);
  const [showAddSocial, setShowAddSocial] = useState(false);
  const [showCustomWidget, setShowCustomWidget] = useState(false);
  const isModule = profileMode === "module" && !isEditMode;
  const [selectedSocialMedia, setSelectedSocialMedia] = useState<{
    icon: string;
    name: string;
  } | null>(null);
  // Use widgets and setWidgets from props, not local state
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [isPdfWidget, setIsPdfWidget] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [lockStates, setLockStates] = useState({
    ajutor: false,
  });
  const [editingWidget, setEditingWidget] = useState<{
    icon: string;
    name: string;
    url: string;
  } | null>(null);
  const [search, setSearch] = useState("");

  useLockScroll(showPopup || showEditPopup);

  //user click social media item
  const handleSelect = (itemName: string) => {
    setSelected(itemName); //save name social media choice
    const selectedItem = SOCIAL_MEDIA.find((item) => item.name === itemName);
    if (selectedItem) {
      setSelectedSocialMedia(selectedItem);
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
  }) => {
    setSelectedSocialMedia(social);
    if (social.name === "PDF") {
      setIsPdfWidget(true);
      setShowPersonalWidget(true);
    } else {
      setShowAddSocial(true);
    }
    setShowPopup(false);
  };

  const handleWidgetAdded = (widget: {
    icon: string;
    name: string;
    url: string;
  }) => {
    setSavedWidgets((prev) => [...prev, widget]);
  };

  const handleWidgetDeleted = (index: number) => {
    setSavedWidgets((prev) => prev.filter((_, i) => i !== index));
  };

  const handleWidgetEdit = (widget: {
    icon: string;
    name: string;
    url: string;
  }) => {
    setEditingWidget(widget);
    setShowEditPopup(true);
  };

  const handleWidgetUpdated = (updatedWidget: {
    icon: string;
    name: string;
    url: string;
  }) => {
    setSavedWidgets((prev) =>
      prev.map((widget) =>
        widget.name === editingWidget?.name &&
        widget.icon === editingWidget?.icon
          ? updatedWidget
          : widget,
      ),
    );
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setSavedWidgets((items) => {
        const oldIndex = items.findIndex((_, i) => i === active.id);
        const newIndex = items.findIndex((_, i) => i === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleLockToggle = (section: string) => {
    setLockStates((prev) => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }));
  };

  if (showPersonalWidget) {
    return isPdfWidget ? (
      <SelectPicture
        onBackToCard={handleBackToCard}
        onBackToRoot={handleBackToRoot}
        onWidgetAdded={handleWidgetAdded}
      />
    ) : (
      <PersonalWidget
        selectedSocialMedia={selectedSocialMedia}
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
      />
    );
  }

  if (showCustomWidget) {
    return (
      <PersonalWidget
        selectedSocialMedia={null}
        onBackToCard={handleBackToCard}
        onBackToRoot={handleBackToRoot}
        onWidgetAdded={handleWidgetAdded}
      />
    );
  }

  const filteredItems = searchItems(SOCIAL_MEDIA, search);

  return (
    <>
      <div className="relative transition-all duration-500">
        {/* Form */}
        <div className={cn(isModule && "rounded-xl bg-lightGray p-3")}>
          {isModule && (
            <div className="flex w-full justify-end">
              <button onClick={() => handleLockToggle("ajutor")}>
                <img
                  src={lockStates.ajutor ? LockIcon : UnlockIcon}
                  alt={lockStates.ajutor ? "lock" : "unlock"}
                  className={cn(
                    "rounded-sm p-[5px] transition-colors",
                    lockStates.ajutor ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <div
            className={cn(
              "mt-3 w-full transition-opacity duration-500 ease-in-out",
              showCard ? "pointer-events-none opacity-0" : "opacity-100",
            )}
          >
            <CommonButton className="w-full" onClick={() => setShowCard(true)}>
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
                      onChange={(e) => setSearch(e.target.value)}
                      className="h-[38px]"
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
                      onClick={() => handleSelect(item.name)}
                      className="flex min-w-[80px] flex-col items-center"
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
                  className="flex cursor-pointer items-center justify-end gap-1"
                  onClick={() => setShowPopup(true)}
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
                    onClick={() => setShowCustomWidget(true)}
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
              onSocialMediaSelect={handleSocialMediaSelectFromPopup}
            />
          </div>
        </div>
      )}

      {/* Saved Widgets */}
      {widgets.length > 0 && (
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={widgets.map((_, i) => i)}
            strategy={verticalListSortingStrategy}
          >
            <div className="mb-16 mt-6 space-y-4 sm:mb-0">
              {widgets.map((widget, index) => (
                <SortableWidgetCard
                  key={index}
                  id={index}
                  widget={widget}
                  onDelete={() => handleWidgetDeleted(index)}
                  onEdit={handleWidgetEdit}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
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
