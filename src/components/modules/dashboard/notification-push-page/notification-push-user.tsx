import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";
import DeleteCard from "@/components/common/delete-card";
import LimitPopup from "@/components/common/limit-popup";
import Overlay from "@/components/common/overlay";
import { Switch } from "@/components/ui/switch";

import useHandleError from "@/hooks/use-handle-error";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { GlowaveActions } from "@/services/glowave/actions";
import { GlowaveWithTemplate } from "@/services/glowave/types";
import { useMembershipStore } from "@/services/membership/stores";
import { NotificationActions } from "@/services/notification/actions";
import {
  CreateNotificationRequest,
  NOTIFICATION_STATUS,
  NotificationStatus,
} from "@/services/notification/types";
import { formatDateTime } from "@/utils/format-date-time";

import NotFoundPage from "../../not-found-page";
import SelectButton from "../_components/select-button";

import CalendarModal from "./calendar-modal";
import SelectGlowave from "./select-glowave";
import {
  NotificationPushFormValues,
  notificationPushSchema,
} from "./validate-form";

const NotificationPushUser = () => {
  const handleError = useHandleError();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const { selectedGlowaveId } = location.state || {};
  const { tier } = useMembershipStore();

  const [openOptionCalendar, setOpenOptionCalendar] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);
  const [scheduledDate, setScheduledDate] = useState<string | undefined>(
    undefined,
  );
  const [isSwitchManuallyOff, setIsSwitchManuallyOff] = useState(false);
  const [openSelect, setOpenSelect] = useState(false);
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const [attached, setAttached] = useState<GlowaveWithTemplate[]>([]);
  const [selectedAttached, setSelectedAttached] = useState<string[]>([]);
  const [status, setStatus] = useState<number | null>(null);
  const [isLimitPopupOpen, setIsLimitPopupOpen] = useState(false);

  const notificationId = searchParams.get("notification_id") || "";
  const notificationTemplateId =
    searchParams.get("notification_template_id") || "";
  const isSchedulingActive =
    openOptionCalendar || (!!scheduledDate && !isSwitchManuallyOff);

  const navigate = useNavigate();
  useLockScroll(openSelect);

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    reset,
  } = useForm<NotificationPushFormValues>({
    resolver: zodResolver(notificationPushSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onSubmit =
    (buttonName: string, status: NotificationStatus, isDate: boolean) =>
    async (data: NotificationPushFormValues) => {
      if (!scheduledDate && isSchedulingActive) {
        toast.error("Veuillez choisir une date et une heure");
        return;
      }

      const dataRequestCreate: CreateNotificationRequest = {
        ...data,
        glowaves: selectedAttached,
        status: status,
        sendAt: isDate ? scheduledDate : undefined,
      };

      const dataRequestUpdate: CreateNotificationRequest = {
        ...data,
        glowaves: selectedAttached,
        status: status,
        sendAt: isDate ? scheduledDate : null,
      };

      if (notificationId) {
        try {
          setActiveButton(buttonName);
          await NotificationActions.UpdateNotification(
            notificationId,
            dataRequestUpdate,
          );

          if (status === NOTIFICATION_STATUS.SENT) {
            toast.success("Notification envoyé");
          } else {
            toast.success("Notification mis à jour");
          }

          navigate(RouteNames.Notifications);
        } catch (error) {
          handleError(error);
        } finally {
          setActiveButton(null);
        }
        return;
      }

      try {
        setActiveButton(buttonName);
        const res =
          await NotificationActions.CreateNotification(dataRequestCreate);

        if (res.payload.status === NOTIFICATION_STATUS.SENT) {
          toast.success("Notification envoyé");
        } else {
          toast.success("Notification créée avec succès");
        }

        navigate(RouteNames.Notifications);
      } catch (error) {
        handleError(error);
      } finally {
        setActiveButton(null);
      }
    };

  const getSelectedAttachedDisplayText = () => {
    if (selectedAttached.length === 0) {
      return "Aucun";
    }

    if (selectedAttached.length === attached.length && attached.length > 0) {
      return "Tout";
    }

    return `${selectedAttached.length} GloWave ${selectedAttached.length === 1 ? "Profile" : "Profiles"} sélectionnées`;
  };

  const onOpenCalendar = () => {
    if (tier === "BASIC") {
      toast.error(
        "Votre forfait Basic ne permet pas de programmer des notifications. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return;
    }
    setOpenCalendar(true);
  };
  const onCloseCalendar = () => {
    setOpenCalendar(false);
  };

  const onCloseDeleteCard = () => {
    setIsOpenDeleteCard(false);
  };

  const handleSchedulingToggle = (val: boolean) => {
    if (tier === "BASIC") {
      setIsLimitPopupOpen(true);
      return;
    }
    setOpenOptionCalendar(val);
    setIsSwitchManuallyOff(!val);
  };

  const handleDelete = async () => {
    try {
      await NotificationActions.DeleteNotification(notificationId);
      toast.success("Le notification a été supprimé");
      navigate(RouteNames.Notifications);
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    const fetchAttached = async () => {
      try {
        const res = await GlowaveActions.GetGlowaveWithTemplate();
        setAttached(res.payload);

        if (!notificationId && !notificationTemplateId) {
          if (selectedGlowaveId) {
            setSelectedAttached([selectedGlowaveId]);
          } else {
            const allIds: string[] = [];
            res.payload.forEach((item) => {
              if (item.glowaves && item.glowaves.length > 0) {
                item.glowaves.forEach((child) => allIds.push(child.id));
              } else {
                allIds.push(item.id);
              }
            });
            setSelectedAttached(allIds);
          }
        }
      } catch (error) {
        handleError(error);
      }
    };

    const fetchNotificationDetail = async () => {
      try {
        const res =
          await NotificationActions.GetNotificationDetail(notificationId);
        setSelectedAttached(res.payload.glowaves.map((item) => item._id));
        reset({
          title: res.payload.title,
          description: res.payload.description,
        });
        setScheduledDate(res.payload.sendAt);
        if (res.payload.sendAt) {
          setIsSwitchManuallyOff(false);
        }
      } catch (error: any) {
        if (error.response?.status === 404) {
          setStatus(error.response?.status);
        } else {
          handleError(error);
        }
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

    fetchAttached();

    if (notificationId) {
      fetchNotificationDetail();
      return;
    }

    if (notificationTemplateId) {
      fetchNotificationTemplateDetail();
      return;
    }
  }, []);

  // useEffect(() => {
  //   if (tier === "FREE") {
  //     navigate(RouteNames.Notifications, { replace: true });
  //   }
  // }, [tier]);

  if (status === 404) {
    return (
      <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-black">
        <NotFoundPage />
      </div>
    );
  }

  return (
    <div className="px-4 py-8 md:px-0">
      <form className="input-border input-gradient mx-auto mb-16 max-w-[560px] rounded-[18px] border p-8 filter lg:mb-0">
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
          <BaseLabel title="GloWave Profile rattachée(s)" />
          <SelectButton
            title={getSelectedAttachedDisplayText()}
            onClick={() => {
              setOpenSelect(true);
            }}
            className={cn(openSelect && "pointer-events-none")}
          />
          {openSelect && (
            <div className="absolute top-6 z-50 w-full">
              <SelectGlowave
                attached={attached}
                initialSelectedIds={selectedAttached}
                isOpen={openSelect}
                setSelectedAttached={setSelectedAttached}
                onClose={() => setOpenSelect(false)}
              />
            </div>
          )}
        </div>

        <div
          className={cn(
            "input-border mt-4 flex flex-col border bg-[#FFFFFF0D] p-3 transition-all duration-300 ease-in-out",
            isSchedulingActive
              ? "max-h-[95px] rounded-[14px]"
              : "max-h-[43px] overflow-hidden rounded-[18px]",
          )}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-lavenderGray">
              Programmer l'envoi
            </p>
            <Switch
              className="h-4 w-[28px]"
              checked={isSchedulingActive}
              onCheckedChange={handleSchedulingToggle}
            />
          </div>
          <SelectButton
            title={
              scheduledDate ? formatDateTime(scheduledDate) : "Date et heure"
            }
            className={cn(
              "mt-4 transition-opacity duration-300 ease-in-out",
              isSchedulingActive ? "opacity-100" : "opacity-0",
            )}
            onClick={onOpenCalendar}
          />
        </div>

        <div className="mt-[25px] flex flex-col space-y-3">
          <CommonButton
            variant="quaternary"
            type="button"
            name="draft"
            className="h-[38px]"
            isLoading={isLoading && activeButton === "draft"}
            onClick={handleSubmit(
              onSubmit("draft", NOTIFICATION_STATUS.DRAFT, isSchedulingActive),
            )}
          >
            <div className="text-quaternary flex items-center gap-1">
              <AppIcon src="/assets/sheet-icon.svg#id" width={18} height={18} />

              <span className="text-base">Brouillon</span>
            </div>
          </CommonButton>

          <CommonButton
            variant="primary"
            type="button"
            name="send"
            className="h-[38px]"
            isLoading={isLoading && activeButton === "sent"}
            onClick={handleSubmit(
              onSubmit(
                "sent",
                isSchedulingActive && scheduledDate
                  ? NOTIFICATION_STATUS.SCHEDULED
                  : NOTIFICATION_STATUS.SENT,
                !!isSchedulingActive,
              ),
            )}
          >
            <div className="flex items-center gap-1">
              <AppIcon
                src="/assets/arrow-right-icon.svg#id"
                width={18}
                height={18}
                className="mt-[1px]"
              />
              <span className="text-base">
                {isSchedulingActive
                  ? "Programmer l'envoi"
                  : "Envoyez maintenant"}
              </span>
            </div>
          </CommonButton>
        </div>
        {notificationId && (
          <CommonButton
            variant="destructive"
            type="button"
            className="mx-auto mt-8 block"
            classNameContent="text-black"
            onClick={() => setIsOpenDeleteCard(true)}
          >
            <AppIcon src="/assets/delete-icon.svg#id" width={18} height={18} />
            <span className="text-base">Supprimer</span>
          </CommonButton>
        )}
      </form>
      {openCalendar && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50"
          onClick={onCloseCalendar}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <CalendarModal
              onClose={onCloseCalendar}
              onConfirm={(date) => {
                setScheduledDate(date.toISOString());
                setOpenCalendar(false);
              }}
              defaultDate={scheduledDate ? new Date(scheduledDate) : undefined}
            />
          </div>
        </div>
      )}

      <Overlay isOpen={isOpenDeleteCard} onClose={onCloseDeleteCard} />
      <DeleteCard
        className={cn(
          "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
          isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        title="Supprimer la notification"
        onClose={onCloseDeleteCard}
        handleDelete={handleDelete}
      />

      <LimitPopup
        isOpen={isLimitPopupOpen}
        onClose={() => setIsLimitPopupOpen(false)}
        title="Envie de programmer vos notifications ?"
      >
        <p>
          Passez au niveau supérieur et pilotez votre communication en toute
          liberté.
        </p>
      </LimitPopup>
    </div>
  );
};

export default NotificationPushUser;
