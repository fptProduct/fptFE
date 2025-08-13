import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import { Switch } from "@/components/ui/switch";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";
import SelectAttached from "../_components/select-attached";
import SelectButton from "../_components/select-button";

import CalendarModal from "./calendar-modal";
import {
  NotificationPushFormValues,
  notificationPushSchema,
} from "./validate-form";

const attached = [
  { name: "Formation" },
  { name: "Support" },
  { name: "Vente" },
];
const NotificationPushPage = () => {
  const location = useLocation();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [openOptionCalendar, setOpenOptionCalendar] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);
  const [scheduledDate, setScheduledDate] = useState<Date | null>(null);
  const [openSelect, setOpenSelect] = useState(false);
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);

  const navigate = useNavigate();

  console.log(scheduledDate);

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<NotificationPushFormValues>({
    resolver: zodResolver(notificationPushSchema),
    defaultValues: {
      title: location.state?.title || "",
      content: location.state?.content || "",
    },
  });

  const queryParams = new URLSearchParams(location.search);
  const tab = queryParams.get("tab") || "notification";

  const onSubmit = (buttonName: string) => async (data: any) => {
    try {
      setActiveButton(buttonName);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(data);
      navigate(RouteNames.Notifications);
    } finally {
      setActiveButton(null);
    }
  };

  const handleCloseCalendar = () => {
    setOpenCalendar(false);
  };

  const handleCloseDeleteCard = () => {
    setIsOpenDeleteCard(false);
  };

  const handleDelete = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Le notification a été supprimé");
    } catch (error) {
      console.log(error);
      toast.error("Impossible de supprimer la notification");
    }
  };
  const handleBackToRoot = () => {
    navigate(`${RouteNames.Notifications}?tab=${tab}`);
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex flex-1 items-center justify-between">
          <div className="flex-1">
            <ButtonReturn onClick={handleBackToRoot} />
          </div>
          <p className="hidden flex-1 text-center text-lg font-semibold md:block">
            Notification Push
          </p>
          <p className="block flex-1 text-center text-lg font-semibold md:hidden">
            Ma GloWave
          </p>
          <div className="flex-1"></div>
        </div>
      </NavBar>
      <div className="px-4 py-[72px] md:px-0">
        <form className="input-border input-gradient mx-auto mt-8 max-w-[560px] rounded-[18px] border p-8 filter">
          <div className="relative flex flex-col">
            <BaseLabel title="Titre de la notification" />
            <Controller
              name="title"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Votre titre de la notification"
                    className="mt-1 h-[35px]"
                    error={error?.message}
                  />
                  <span className="absolute top-[65px] self-end text-[10px] font-medium opacity-40 md:top-[63px]">
                    {field.value.length}/40
                  </span>
                </>
              )}
            />
          </div>

          <div className="relative mt-[27px] flex flex-col">
            <BaseLabel title="Contenu de la notification" />
            <Controller
              name="content"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseTextarea
                    {...field}
                    placeholder="Votre contenu de la notification"
                    className="mt-1 h-[84px]"
                    error={error?.message}
                  />
                  <span className="absolute top-[113px] self-end text-[10px] font-medium opacity-40">
                    {field.value.length}/120
                  </span>
                </>
              )}
            />
          </div>

          {/* <div className="relative mt-[27px] flex flex-col">
            <BaseLabel title="GloWave rattachée(s)" />
            <Controller
              name="attached"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    icon={
                      <AppIcon
                        src="/assets/select-icon.svg"
                        width={10}
                        height={10}
                        className="cursor-pointer"
                      />
                    }
                    className="mt-1"
                    classNameInput="cursor-pointer"
                    value={"Aucun"}
                    isShowClear={false}
                    error={error?.message}
                    readOnly
                    onClick={() => {
                      setOpenSelect(true);
                    }}
                  />
                </>
              )}
            />

            <>
              <div
                className={cn(
                  "fixed inset-0 z-40 flex items-center justify-center bg-transparent",
                  openSelect ? "flex" : "hidden",
                )}
                onClick={() => setOpenSelect(false)}
              ></div>
              <Select
                className={cn(
                  "absolute top-6 z-50 transition-all duration-300 ease-in-out",
                  openSelect ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                onClose={() => setOpenSelect(false)}
              />
            </>
          </div> */}

          <div className="relative mt-[27px] space-y-1">
            <BaseLabel title="GloWave rattachée(s)" />
            <SelectButton
              title="Aucun"
              onClick={() => {
                setOpenSelect(true);
              }}
            />
            <>
              <div
                className={cn(
                  "fixed inset-0 z-40 flex items-center justify-center bg-transparent",
                  openSelect ? "flex" : "hidden",
                )}
                onClick={() => setOpenSelect(false)}
              ></div>
              <SelectAttached
                attached={attached}
                className={cn(
                  "absolute top-6 z-50 transition-all duration-300 ease-in-out",
                  openSelect ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                onClose={() => setOpenSelect(false)}
              />
            </>
          </div>

          <div
            className={cn(
              "input-border mt-4 flex flex-col border bg-[#FFFFFF0D] p-3 transition-all duration-300 ease-in-out",
              openOptionCalendar
                ? "max-h-[95px] rounded-[14px]"
                : "max-h-[43px] overflow-hidden rounded-[18px]",
            )}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-lavenderGray">
                Programmer l’envoi
              </p>
              <Switch
                className="h-4 w-[28px]"
                checked={openOptionCalendar}
                onCheckedChange={setOpenOptionCalendar}
              />
            </div>
            <SelectButton
              title="Date et heure"
              className={cn(
                "mt-4 transition-opacity duration-300 ease-in-out",

                openOptionCalendar ? "opacity-100" : "opacity-0",
              )}
              onClick={() => setOpenCalendar(true)}
            />
          </div>

          <div className="mt-[25px] flex flex-col space-y-3">
            <CommonButton
              variant="quaternary"
              type="button"
              name="draft"
              className="h-[38px]"
              isLoading={isLoading && activeButton === "draft"}
              onClick={handleSubmit(onSubmit("draft"))}
            >
              <div className="text-quaternary flex items-center gap-1">
                <AppIcon
                  src="/assets/sheet-icon.svg#id"
                  width={18}
                  height={18}
                />

                <span className="text-base">Brouillon</span>
              </div>
            </CommonButton>

            {/* <CommonButton
              variant="secondary"
              type="button"
              onClick={() => setOpenCalendar(true)}
            >
              <div className="flex items-center gap-1">
                <div className="text-white">
                  <AppIcon
                    src="/assets/calendar-icon.svg"
                    width={18}
                    height={18}
                  />
                </div>
                <span className="text-base">Programmer</span>
              </div>
            </CommonButton> */}
            <CommonButton
              variant="primary"
              type="button"
              name="send"
              className="h-[38px]"
              isLoading={isLoading && activeButton === "send"}
              onClick={handleSubmit(onSubmit("send"))}
            >
              <div className="flex items-center gap-1">
                <AppIcon
                  src="/assets/arrow-right-icon.svg#id"
                  width={18}
                  height={18}
                  className="mt-[1px]"
                />
                <span className="text-base">Envoyez maintenant</span>
              </div>
            </CommonButton>
          </div>
          {location.state?.id && (
            <CommonButton
              variant="destructive"
              type="button"
              className="mx-auto mt-8 block"
              classNameContent="text-black"
              onClick={() => setIsOpenDeleteCard(true)}
            >
              <AppIcon
                src="/assets/delete-icon.svg#id"
                width={18}
                height={18}
              />
              <span className="text-base">Supprimer</span>
            </CommonButton>
          )}
        </form>
        {openCalendar && (
          <div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/50"
            onClick={handleCloseCalendar}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <CalendarModal
                onClose={handleCloseCalendar}
                onConfirm={(date) => {
                  setScheduledDate(date);
                  setOpenCalendar(false);
                }}
              />
            </div>
          </div>
        )}
      </div>

      <Overlay isOpen={isOpenDeleteCard} onClose={handleCloseDeleteCard} />
      <DeleteCard
        className={cn(
          "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
          isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        title="Supprimer la notification"
        onClose={handleCloseDeleteCard}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default NotificationPushPage;
