import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";
import { Switch } from "@/components/ui/switch";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

import SelectButton from "../_components/select-button";
import TabSuperAdmin, {
  TabSuperAdminType,
} from "../notifications-page/tab-super-admin";
import TabUser from "../notifications-page/tab-user";

import CalendarModal from "./calendar-modal";
import {
  NotificationPushFormValues,
  notificationPushSchema,
} from "./validate-form";

type SendTo = {
  type: TabSuperAdminType;
  quantity: number;
};

const NotificationPushSuperAdmin = () => {
  const location = useLocation();
  const [openOptionCalendar, setOpenOptionCalendar] = useState(false);
  const [openCalendar, setOpenCalendar] = useState(false);
  const [scheduledDate, setScheduledDate] = useState<Date | null>(null);
  const [activeButton, setActiveButton] = useState<string | null>(null);
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);

  const [openSenTo, setOpenSenTo] = useState(false);
  const [selectedSenTo, setSelectedSenTo] = useState<SendTo[]>([]);

  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<NotificationPushFormValues>({
    resolver: zodResolver(notificationPushSchema),
    defaultValues: {
      title: location.state?.title || "",
      description: location.state?.content || "",
    },
  });

  const onSubmit = (buttonName: string) => async (data: any) => {
    try {
      setActiveButton(buttonName);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("data", {
        ...data,
        sendTo: selectedSenTo,
        scheduledDate: scheduledDate,
      });
      navigate(RouteNames.Notifications);
    } finally {
      setActiveButton(null);
    }
  };

  const handleAddTag = (type: TabSuperAdminType, quantity: number) => {
    if (selectedSenTo.some((item) => item.type === type)) {
      return;
    }
    setSelectedSenTo((prev) => [...prev, { type: type, quantity: quantity }]);
  };

  const handleRemoveTag = (
    e: React.MouseEvent,
    typeToRemove: TabSuperAdminType,
  ) => {
    e.stopPropagation();
    setSelectedSenTo(
      selectedSenTo.filter((filterItem) => filterItem.type !== typeToRemove),
    );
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

  useEffect(() => {
    if (location.state?.id) {
      setSelectedSenTo([
        {
          type: "client",
          quantity: 1858,
        },
        {
          type: "dealer",
          quantity: 20,
        },
      ]);
    }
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
                onClick={() => handleAddTag("client", 1852)}
              >
                <TabSuperAdmin type="client" />
                <TabUser quantity={1852} className="border-none p-0 text-xs" />
              </div>
              <div
                className="flex items-center justify-between"
                onClick={() => handleAddTag("dealer", 26)}
              >
                <TabSuperAdmin type="dealer" />
                <TabUser quantity={26} className="border-none p-0 text-xs" />
              </div>
              <div
                className="flex items-center justify-between"
                onClick={() => handleAddTag("popup", 26)}
              >
                <TabSuperAdmin type="popup" />
                <TabUser quantity={26} className="border-none p-0 text-xs" />
              </div>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "input-border mt-4 flex flex-col border bg-[#FFFFFF0D] p-3 transition-all duration-300 ease-in-out",
            openOptionCalendar
              ? "max-h-[95px] rounded-[14px]"
              : "max-h-[54px] overflow-hidden rounded-[18px]",
          )}
        >
          <div className="flex translate-y-1 items-center justify-between">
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
              <AppIcon src="/assets/sheet-icon.svg#id" width={18} height={18} />

              <span className="text-base">Brouillon</span>
            </div>
          </CommonButton>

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
            <AppIcon src="/assets/delete-icon.svg#id" width={18} height={18} />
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

export default NotificationPushSuperAdmin;
