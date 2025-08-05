import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import CalendarModal from "./calendar";
import Select from "./select";
import {
  NotificationPushFormValues,
  notificationPushSchema,
} from "./validate-form";
const NotificationPushPage = () => {
  const location = useLocation();
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const [openCalendar, setOpenCalendar] = useState(false);
  const [scheduledDate, setScheduledDate] = useState<Date | null>(null);
  const [openSelect, setOpenSelect] = useState(false);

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

  const onSubmit = async (data: any) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
    navigate(RouteNames.Notifications);
  };

  const handleCloseCalendar = () => {
    setOpenCalendar(false);
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex flex-1 items-center justify-between">
          <div className="flex-1">
            <ButtonReturn href={RouteNames.Notifications} />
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
        <form
          className="input-border input-gradient mx-auto mt-8 max-w-[560px] rounded-[18px] border p-8 filter"
          onSubmit={handleSubmit(onSubmit)}
        >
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
                    className="mt-1"
                    error={error?.message}
                  />
                  <span className="absolute top-[70px] self-end text-[10px] font-medium opacity-40 md:top-[68px]">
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
                  <span className="absolute top-[110px] self-end text-[10px] font-medium opacity-40">
                    {field.value.length}/120
                  </span>
                </>
              )}
            />
          </div>

          <div className="relative mt-[27px] flex flex-col">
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
          </div>

          <div className="mt-[25px] flex flex-col space-y-3">
            <CommonButton
              variant="quaternary"
              type="button"
              onClick={() => navigate(RouteNames.Notifications)}
            >
              <div className="text-quaternary flex items-center gap-1">
                <AppIcon src="/assets/sheet-icon.svg" width={18} height={18} />

                <span className="text-base">Brouillon</span>
              </div>
            </CommonButton>

            <CommonButton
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
            </CommonButton>
            <CommonButton variant="primary" type="submit" isLoading={isLoading}>
              <div className="flex items-center gap-1">
                <AppIcon
                  src="/assets/arrow-right-icon.svg"
                  width={18}
                  height={18}
                  className="mt-[1px]"
                />
                <span className="text-base">Envoyez maintenant</span>
              </div>
            </CommonButton>
          </div>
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
    </div>
  );
};

export default NotificationPushPage;
