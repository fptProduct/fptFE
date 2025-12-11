import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { Switch } from "@/components/ui/switch";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import {
  NOTIFICATION_STATUS,
  NotificationStatus,
} from "@/services/notification/types";
import { NotificationAdminActions } from "@/services/notification-admin/actions";
import {
  CreateNotificationAdminRequest,
  ReceiveType,
} from "@/services/notification-admin/types";
import { formatDateTime } from "@/utils/format-date-time";

import SelectButton from "../_components/select-button";
import TabSuperAdmin, {
  TabSuperAdminType,
} from "../notifications-page/tab-super-admin";
import TabUser from "../notifications-page/tab-user";

import CalendarModal from "./calendar-modal";
import TextEditor from "./text-editor";
import {
  NotificationPushFormValues,
  notificationPushSchema,
} from "./validate-form";

type SendTo = {
  type: TabSuperAdminType;
  quantity: number;
};

type sendType = "news" | "marketing";

const NotificationPushSuperAdmin = () => {
  const handleError = useHandleError();
  const [searchParams] = useSearchParams();

  const [openOptionCalendar, setOpenOptionCalendar] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);
  const [scheduledDate, setScheduledDate] = useState<string | undefined>(
    undefined,
  );
  const [isSwitchManuallyOff, setIsSwitchManuallyOff] = useState(false);

  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);

  const [openSenTo, setOpenSenTo] = useState(false);
  const [selectedSenTo, setSelectedSenTo] = useState<SendTo[]>([]);
  const [selectSentToValue, setSelectSentToValue] = useState<ReceiveType[]>([]);

  const [receiverCountClient, setReceiverCountClient] = useState(0);
  const [receiverCountSale, setReceiverCountSale] = useState(0);

  const notificationId = searchParams.get("notification_id") || "";
  const isSchedulingActive =
    openOptionCalendar || (!!scheduledDate && !isSwitchManuallyOff);

  const [isEditorActive, setIsEditorActive] = useState(false);

  const queryTab = searchParams.get("tab") as sendType | null;

  const navigate = useNavigate();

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
      content: "",
    },
  });

  const onSubmit =
    (buttonName: string, status: NotificationStatus, isDate: boolean) =>
    async (data: NotificationPushFormValues) => {
      if (!scheduledDate && isSchedulingActive) {
        toast.error("Veuillez choisir une date et une heure");
        return;
      }

      // Determine sendType from queryTab
      const sendTypeValue =
        queryTab === "news" ? "SYSTEM_NEWS" : "SYSTEM_MARKETING";

      const dataRequestCreate: CreateNotificationAdminRequest = {
        ...data,
        status: status,
        sendAt: isDate ? scheduledDate : undefined,
        content: isEditorActive ? data.content : undefined,
        sendType: sendTypeValue,
        receiveTypes:
          selectSentToValue.length > 0 ? selectSentToValue : undefined,
      };

      const dataRequestUpdate: CreateNotificationAdminRequest = {
        ...data,
        status: status,
        sendAt: isDate ? scheduledDate : null,
        content: isEditorActive ? data.content : null,
        sendType: sendTypeValue,
        receiveTypes: selectSentToValue.length > 0 ? selectSentToValue : [],
      };

      if (notificationId) {
        try {
          setActiveButton(buttonName);
          await NotificationAdminActions.UpdateNotificationAdmin(
            notificationId,
            dataRequestUpdate,
          );

          if (status === NOTIFICATION_STATUS.SENT) {
            toast.success("Notification envoyé");
          } else {
            toast.success("Notification mis à jour");
          }

          navigate(`${RouteNames.Notifications}?tab=${queryTab}`);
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
          await NotificationAdminActions.CreateNotificationAdmin(
            dataRequestCreate,
          );

        if (res.payload.status === NOTIFICATION_STATUS.SENT) {
          toast.success("Notification envoyé");
        } else {
          toast.success("Notification créée avec succès");
        }

        navigate(`${RouteNames.Notifications}?tab=${queryTab}`);
      } catch (error) {
        handleError(error);
      } finally {
        setActiveButton(null);
      }
    };

  const handleAddTag = (type: TabSuperAdminType, quantity: number) => {
    if (selectedSenTo.some((item) => item.type === type)) {
      return;
    }
    setSelectedSenTo((prev) => [...prev, { type: type, quantity: quantity }]);
    setSelectSentToValue((prev) => [...prev, type]);
  };

  const handleRemoveTag = (
    e: React.MouseEvent,
    typeToRemove: TabSuperAdminType,
  ) => {
    e.stopPropagation();
    setSelectedSenTo(
      selectedSenTo.filter((filterItem) => filterItem.type !== typeToRemove),
    );
    setSelectSentToValue((prev) =>
      prev.filter((item) => item !== typeToRemove),
    );
  };

  const onCloseCalendar = () => {
    setOpenCalendar(false);
  };

  const onCloseDeleteCard = () => {
    setIsOpenDeleteCard(false);
  };

  const handleDelete = async () => {
    try {
      await NotificationAdminActions.DeleteNotificationAdmin(notificationId);
      toast.success("Le notification a été supprimé");
      navigate(`${RouteNames.Notifications}?tab=${queryTab}`);
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    const fetchReceiverCountClient = async () => {
      try {
        const res = await NotificationAdminActions.GetReceiverCount("C");
        setReceiverCountClient(res.payload);
        return res.payload;
      } catch (error) {
        handleError(error);
        return 0;
      }
    };

    const fetchReceiverCountSale = async () => {
      try {
        const res = await NotificationAdminActions.GetReceiverCount("R");
        setReceiverCountSale(res.payload);
        return res.payload;
      } catch (error) {
        handleError(error);
        return 0;
      }
    };

    const fetchAll = async () => {
      const [clientCount, saleCount] = await Promise.all([
        fetchReceiverCountClient(),
        fetchReceiverCountSale(),
      ]);

      if (notificationId) {
        try {
          const res =
            await NotificationAdminActions.GetNotificationAdminDetail(
              notificationId,
            );
          reset({
            title: res.payload.title,
            description: res.payload.description,
            content: res.payload.content || "",
          });
          setScheduledDate(res.payload.sendAt);
          setSelectSentToValue(res.payload.receiveTypes);

          setSelectedSenTo(
            res.payload.receiveTypes.map((type) => ({
              type,
              quantity: type === "C" ? clientCount : saleCount,
            })),
          );

          if (res.payload.sendAt) {
            setIsSwitchManuallyOff(false);
          }
          if (res.payload.content) {
            setIsEditorActive(true);
          }
        } catch (error) {
          handleError(error);
        }
      }
    };

    fetchAll();
  }, []);

  return (
    <div className="px-4 py-8 md:px-0">
      <form className="mx-auto max-w-[560px]">
        <div className="input-border input-gradient w-full rounded-[18px] border p-4 filter">
          <h4 className="text-base font-semibold">Résumé de la notification</h4>
          <Controller
            name="title"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <BaseInput
                  {...field}
                  placeholder="Votre titre de la notification"
                  className="mt-3 h-[35px]"
                  error={error?.message}
                />
              </>
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <BaseTextarea
                  {...field}
                  placeholder="Votre contenu de la notification"
                  className="mt-3 h-[84px]"
                  error={error?.message}
                />
              </>
            )}
          />
        </div>

        <div
          className={cn(
            "card-border-2 card-border-5 mt-3 border p-4 transition-all duration-500 ease-in-out",
            isEditorActive
              ? "rounded-[14px] opacity-100"
              : "max-h-[54px] overflow-hidden rounded-[18px]",
          )}
        >
          <div className="flex items-center justify-between">
            <h4 className="text-base font-semibold">Editeur de texte</h4>
            <Switch
              className="h-4 w-[28px]"
              checked={isEditorActive}
              onCheckedChange={(val) => setIsEditorActive(val)}
            />
          </div>

          <div
            className={cn(
              "mt-4 transition-opacity duration-500 ease-in-out",
              isEditorActive ? "opacity-100" : "opacity-0",
            )}
          >
            <Controller
              name="content"
              control={control}
              render={({ field }) => (
                <TextEditor
                  value={field.value}
                  onChange={(value) => {
                    field.onChange(value);
                  }}
                />
              )}
            />
          </div>
        </div>

        <div className="input-border input-gradient mt-3 rounded-[18px] border p-4">
          <div
            className={cn(
              "input-border input-gradient flex w-full cursor-pointer flex-col rounded-xl border text-sm font-medium transition-all duration-300 ease-in-out",
              openSenTo ? "max-h-[140px]" : "max-h-[35px] overflow-hidden",
            )}
          >
            <div
              className="flex h-[35px] items-center justify-between px-3 py-2"
              onClick={() => setOpenSenTo(!openSenTo)}
            >
              {selectedSenTo.length > 0 && (
                <div className="flex gap-1">
                  {selectedSenTo.map((item, index) => (
                    <TabSuperAdmin
                      key={index}
                      type={item.type}
                      isClose={true}
                      onClose={(e) => handleRemoveTag(e, item.type)}
                    />
                  ))}
                  <TabUser
                    quantity={selectedSenTo.reduce(
                      (total, item) => total + item.quantity,
                      0,
                    )}
                    className="border-none p-0 text-xs"
                  />
                </div>
              )}
              {selectedSenTo.length === 0 && <span>Envoyer à</span>}
              <img src="/assets/select-icon.svg" />
            </div>
            <div
              className={cn(
                "input-border mt-0 space-y-2 rounded-b-xl border-t px-3 py-2 transition-all duration-300 ease-in-out",
                openSenTo ? "opacity-100" : "opacity-0",
              )}
            >
              <div
                className="flex items-center justify-between"
                onClick={() => handleAddTag("C", receiverCountClient)}
              >
                <TabSuperAdmin type="C" />
                <TabUser
                  quantity={receiverCountClient}
                  className="border-none p-0 text-xs"
                />
              </div>
              <div
                className="flex items-center justify-between"
                onClick={() => handleAddTag("R", receiverCountSale)}
              >
                <TabSuperAdmin type="R" />
                <TabUser
                  quantity={receiverCountSale}
                  className="border-none p-0 text-xs"
                />
              </div>
              {/* <div
                className="flex items-center justify-between"
                onClick={() => handleAddTag("popup", 26)}
              >
                <TabSuperAdmin type="popup" />
                <TabUser quantity={26} className="border-none p-0 text-xs" />
              </div> */}
            </div>
          </div>
        </div>

        <div
          className={cn(
            "input-border mt-4 flex flex-col border bg-[#FFFFFF0D] p-3 transition-all duration-300 ease-in-out",
            isSchedulingActive
              ? "max-h-[95px] rounded-[14px]"
              : "max-h-[54px] overflow-hidden rounded-[18px]",
          )}
        >
          <div className="flex translate-y-1 items-center justify-between">
            <p className="text-sm font-medium text-lavenderGray">
              Programmer l'envoi
            </p>
            <Switch
              className="h-4 w-[28px]"
              checked={isSchedulingActive}
              onCheckedChange={(val) => {
                setOpenOptionCalendar(val);
                setIsSwitchManuallyOff(!val);
              }}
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
    </div>
  );
};

export default NotificationPushSuperAdmin;
