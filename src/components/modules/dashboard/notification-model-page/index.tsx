import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { GlowaveActions } from "@/services/glowave/actions";
import { GetGlowaveRequest, Glowave } from "@/services/glowave/types";
import { NotificationActions } from "@/services/notification/actions";
import { CreateNotificationTemplateRequest } from "@/services/notification/types";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";
import SelectAttached, {
  SelectAttachedType,
} from "../_components/select-attached";
// import SelectAttached from "../_components/select-attached";
import SelectButton from "../_components/select-button";

import {
  NotificationModelFormValues,
  notificationModelSchema,
} from "./validate-form-model";

const NotificationModelPage = () => {
  const location = useLocation();
  const handleError = useHandleError();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [openSelect, setOpenSelect] = useState(false);
  const [searchParams] = useSearchParams();
  const [attached, setAttached] = useState<SelectAttachedType[]>([]);
  const [selectedAttached, setSelectedAttached] = useState<string[]>([]);

  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const tab = queryParams.get("tab") || "notification";
  const notificationTemplateId =
    searchParams.get("notification_template_id") || "";

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting: isLoading },
  } = useForm<NotificationModelFormValues>({
    resolver: zodResolver(notificationModelSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const handleBackToRoot = () => {
    navigate(`${RouteNames.Notifications}?tab=${tab}`);
  };

  const onSubmit = async (data: any) => {
    const dataRequest: CreateNotificationTemplateRequest = {
      glowaves: selectedAttached,
      title: data.title,
      description: data.description,
      isPublished: true,
    };
    if (tab === "model" && !notificationTemplateId) {
      try {
        await NotificationActions.CreateNotificationTemplate(dataRequest);
        toast.success("Modèle de notification créé avec succès");
        navigate(`${RouteNames.Notifications}?tab=${tab}`);
      } catch (error) {
        handleError(error);
      }
      return;
    }

    if (tab === "model" && notificationTemplateId) {
      try {
        await NotificationActions.UpdateNotificationTemplate(
          notificationTemplateId,
          dataRequest,
        );
        toast.success("Modèle de notification modifié avec succès");
        navigate(`${RouteNames.Notifications}?tab=${tab}`);
      } catch (error) {
        handleError(error);
      }
      return;
    }
  };

  useEffect(() => {
    const fetchAttached = async () => {
      const dataRequest: GetGlowaveRequest = {
        limit: 40,
        page: 1,
        isPublished: true,
        q: "",
      };
      try {
        const res = await GlowaveActions.GetGlowave(dataRequest);
        const dataAttached = res.payload.data.map((item: Glowave) => ({
          name: item.name,
          value: item._id,
        }));
        setAttached(dataAttached);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchNotificationTemplateDetail = async () => {
      try {
        const res = await NotificationActions.GetNotificationTemplateDetail(
          notificationTemplateId,
        );
        setSelectedAttached(res.payload.glowaves.map((item) => item._id));
        reset({
          title: res.payload.title,
          description: res.payload.description,
        });
      } catch (error) {
        handleError(error);
      }
    };

    if (notificationTemplateId) {
      fetchNotificationTemplateDetail();
    }

    fetchAttached();
  }, []);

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
      <div className="px-4 py-8 md:px-0">
        <form
          className="input-border input-gradient mx-auto max-w-[560px] rounded-[18px] border p-8 filter"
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
              name="description"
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
              title={
                selectedAttached.length > 0
                  ? `${selectedAttached.length} GloWave sélectionnées`
                  : "Aucun"
              }
              onClick={() => {
                setOpenSelect(true);
              }}
              className={cn(openSelect && "pointer-events-none")}
            />
            <SelectAttached
              attached={attached}
              initialSelectedIds={selectedAttached}
              isOpen={openSelect}
              setSelectedAttached={setSelectedAttached}
              className={cn(
                "absolute top-6 z-50 transition-all duration-300 ease-in-out",
                openSelect
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0",
              )}
              onClose={() => setOpenSelect(false)}
            />
          </div>

          <div className="mt-[25px] flex flex-col space-y-3">
            {notificationTemplateId && (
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
            )}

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
