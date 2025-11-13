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
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { GlowaveActions } from "@/services/glowave/actions";
import { GetGlowaveRequest, Glowave } from "@/services/glowave/types";
import { useMembershipStore } from "@/services/membership/stores";
import { NotificationActions } from "@/services/notification/actions";
import { CreateNotificationTemplateRequest } from "@/services/notification/types";

import NotFoundPage from "../../not-found-page";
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
  const { tier } = useMembershipStore();

  const [openSelect, setOpenSelect] = useState(false);
  const [searchParams] = useSearchParams();
  const [attached, setAttached] = useState<SelectAttachedType[]>([]);
  const [selectedAttached, setSelectedAttached] = useState<string[]>([]);
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [status, setStatus] = useState<number | null>(null);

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

  const handleDelete = async () => {
    try {
      await NotificationActions.DeleteNotificationTemplate(
        notificationTemplateId,
      );
      toast.success("Le modèle de notification a été supprimé");
      navigate(`${RouteNames.Notifications}?tab=${tab}`);
    } catch (error) {
      handleError(error);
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
      } catch (error: any) {
        if (error.response?.status === 404) {
          setStatus(error.response?.status);
        } else {
          handleError(error);
        }
      }
    };

    if (notificationTemplateId) {
      fetchNotificationTemplateDetail();
    }

    fetchAttached();
  }, []);

  useEffect(() => {
    if (tier === "FREE" || tier === null) {
      toast.error(
        "Votre forfait Free ne permet pas de créer des modèles de notifications. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      navigate(`${RouteNames.Notifications}?tab=${tab}`, { replace: true });
    }
  }, [tier]);

  if (status === 404) {
    return (
      <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-black">
        <NotFoundPage />
      </div>
    );
  }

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
                    maxLength={40}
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
                    maxLength={120}
                    error={error?.message}
                  />
                  <span className="absolute top-[113px] self-end text-[10px] font-medium opacity-40">
                    {field.value.length}/120
                  </span>
                </>
              )}
            />
          </div>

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
                onClick={() => setIsOpenDeleteCard(true)}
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

      <Overlay
        isOpen={isOpenDeleteCard}
        onClose={() => setIsOpenDeleteCard(false)}
      />
      <DeleteCard
        className={cn(
          "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
          isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        title="Supprimer le modèle de notification"
        onClose={() => setIsOpenDeleteCard(false)}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default NotificationModelPage;
