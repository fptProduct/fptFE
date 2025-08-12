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
import SelectAttached from "../_components/select-attached";
import SelectButton from "../_components/select-button";

import {
  NotificationModelFormValues,
  notificationModelSchema,
} from "./validate-form-model";

const attached = [
  { name: "Formation" },
  { name: "Support" },
  { name: "Vente" },
];
const NotificationModelPage = () => {
  const location = useLocation();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [openSelect, setOpenSelect] = useState(false);

  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const tab = queryParams.get("tab") || "notification";

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<NotificationModelFormValues>({
    resolver: zodResolver(notificationModelSchema),
    defaultValues: {
      title: location.state?.title || "",
      content: location.state?.content || "",
    },
  });

  const handleBackToRoot = () => {
    navigate(`${RouteNames.Notifications}?tab=${tab}`);
  };

  const onSubmit = async (data: any) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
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
            Modèle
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
              title="Stéphane Miralles"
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

          <div className="mt-[25px] flex flex-col space-y-3">
            <CommonButton
              variant="quaternary"
              type="button"
              name="draft"
              className="h-[38px]"
            >
              <div className="text-quaternary flex items-center gap-1">
                <AppIcon
                  src="/assets/delete-icon.svg#id"
                  width={18}
                  height={18}
                />
                <span className="mt-[2px] text-base">Supprimer</span>
              </div>
            </CommonButton>

            <CommonButton
              variant="secondary"
              type="submit"
              name="send"
              className="h-[38px]"
              isLoading={isLoading}
            >
              <div className="flex items-center gap-1">
                <AppIcon
                  src="/assets/update-icon.svg#id"
                  width={18}
                  height={18}
                  className="mt-[1px]"
                />
                <span className="text-base">Mettre à jour</span>
              </div>
            </CommonButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NotificationModelPage;
