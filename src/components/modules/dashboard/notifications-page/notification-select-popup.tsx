import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import Choice from "@/components/app/popup-gen-me/components/choice";
import LimitPopup from "@/components/common/limit-popup";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { NotificationActions } from "@/services/notification/actions";
import { NotificationTemplateItem } from "@/services/notification/types";

interface NotificationSelectPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const OPTIONS = [
  {
    icon: "/assets/bell-icon.svg#id",
    title: "Créer une notification",
    desc: "Créez une notification à partir de zéro.",
    type: "notification" as const,
  },
  {
    icon: "/assets/widget.svg#id",
    title: "Créer un modèle",
    desc: "Développez un modèle de notification qui pourra servir de base.",
    type: "model" as const,
  },
  {
    icon: "/assets/sheet-icon.svg#id",
    title: "Utiliser un modèle existant",
    desc: "Créez votre notification en utilisant un modèle existant.",
    type: "useTemplate" as const,
  },
];

const NotificationSelectPopup = ({
  isOpen = false,
  onClose,
}: NotificationSelectPopupProps) => {
  const navigate = useNavigate();
  const handleError = useHandleError();
  const { tier } = useMembershipStore();
  const [templates, setTemplates] = useState<NotificationTemplateItem[]>([]);
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [templateError, setTemplateError] = useState("");
  const [templateSelectOpen, setTemplateSelectOpen] = useState(false);
  const [templateSearch, setTemplateSearch] = useState("");
  const [isLimitPopupOpen, setIsLimitPopupOpen] = useState(false);

  const selectedTemplateName = selectedTemplateId
    ? (templates.find((t) => t._id === selectedTemplateId)?.title ?? "")
    : "Aucun";

  const filteredTemplates = useMemo(() => {
    if (!templateSearch.trim()) return templates;
    const q = templateSearch.toLowerCase().trim();
    return templates.filter((t) => (t.title || "").toLowerCase().includes(q));
  }, [templates, templateSearch]);

  useEffect(() => {
    if (!isOpen) {
      setSelectedTemplateId("");
      setTemplateError("");
      setTemplateSelectOpen(false);
      setTemplateSearch("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const fetchTemplates = async () => {
      try {
        setIsLoadingTemplates(true);
        const res = await NotificationActions.GetNotificationTemplate({
          limit: 50,
          page: 1,
        });
        if (!cancelled) setTemplates(res.payload.data ?? []);
      } catch (err) {
        if (!cancelled) handleError(err);
      } finally {
        if (!cancelled) setIsLoadingTemplates(false);
      }
    };
    fetchTemplates();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only fetch when popup opens
  }, [isOpen]);

  if (!isOpen) return null;

  const checkTierForNotification = () => {
    if (tier === "FREE") {
      toast.error(
        "Votre forfait Free ne permet pas de créer des notifications. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return false;
    }
    return true;
  };

  const checkTierForModel = () => {
    if (tier === "FREE" || tier === "BASIC") {
      setIsLimitPopupOpen(true);
      return false;
    }
    return true;
  };

  const handleOptionClick = (type: (typeof OPTIONS)[number]["type"]) => {
    if (type === "notification") {
      if (!checkTierForNotification()) return;
      navigate(`${RouteNames.NotificationPush}?tab=notification`);
      onClose?.();
      return;
    }
    if (type === "model") {
      if (!checkTierForModel()) return;
      navigate(`${RouteNames.NotificationModel}?tab=model`);
      onClose?.();
      return;
    }
    if (type === "useTemplate") {
      if (!checkTierForNotification()) return;
      if (!selectedTemplateId) {
        setTemplateError("Veuillez sélectionner un modèle.");
        return;
      }
      setTemplateError("");
      navigate(
        `${RouteNames.NotificationPush}?tab=notification&notification_template_id=${selectedTemplateId}`,
      );
      onClose?.();
    }
  };

  const handleClose = () => {
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-[500px] rounded-xl bg-darkGrape/50 p-6 backdrop-blur-md">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-medium text-white">
            Que souhaitez-vous créer ?
          </h2>
          <button
            onClick={handleClose}
            className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          >
            <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {OPTIONS.map((option) => (
            <div key={option.title}>
              <Choice
                icon={option.icon}
                title={option.title}
                desc={option.desc}
                onClick={() => handleOptionClick(option.type)}
                className="rounded-[9px] p-3 transition-colors duration-200 hover:bg-white/10"
              />
              {option.type === "useTemplate" && (
                <div
                  className="mt-2 pl-[75px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <label className="mb-1 block text-left text-base font-medium text-white">
                    Sélectionner un modèle
                  </label>
                  <Popover
                    open={templateSelectOpen}
                    onOpenChange={(open) => {
                      setTemplateSelectOpen(open);
                      if (!open) {
                        setTemplateError("");
                        setTemplateSearch("");
                      }
                    }}
                  >
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        disabled={isLoadingTemplates}
                        className={cn(
                          "card-border-5 select-gradient flex w-full min-w-0 items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium text-white transition-colors",
                          templateError && "border-red-500",
                          isLoadingTemplates && "cursor-not-allowed opacity-60",
                        )}
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {isLoadingTemplates
                            ? "Chargement..."
                            : selectedTemplateName}
                        </span>
                        <AppIcon
                          src="/assets/select-icon.svg#id"
                          width={7}
                          height={14}
                        />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="background-calendar card-border-3 w-full min-w-[200px] rounded-2xl p-0 py-[10px] text-white backdrop-blur-[60px] backdrop-filter"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="input-border text-quaternary-2 border-b px-[18px] pb-3 text-sm font-medium">
                          <input
                            type="text"
                            value={templateSearch}
                            onChange={(e) => setTemplateSearch(e.target.value)}
                            placeholder="Rechercher"
                            className="w-full bg-transparent outline-none placeholder:text-white/60"
                          />
                        </div>
                        <div className="px-[10px]">
                          {templates.length === 0 && !isLoadingTemplates && (
                            <p className="px-2 py-2 text-sm text-lavenderGray">
                              Aucun modèle disponible
                            </p>
                          )}
                          {templates.length > 0 &&
                            filteredTemplates.length === 0 && (
                              <p className="px-2 py-2 text-sm text-lavenderGray">
                                Aucun résultat
                              </p>
                            )}
                          {filteredTemplates.map((t) => (
                            <button
                              key={t._id}
                              type="button"
                              onClick={() => {
                                setSelectedTemplateId(t._id);
                                setTemplateError("");
                                setTemplateSelectOpen(false);
                              }}
                              className={cn(
                                "flex w-full items-center gap-[5px] rounded-md p-2 text-left transition-all",
                                selectedTemplateId === t._id &&
                                  "bg-lavenderGray/10",
                              )}
                            >
                              <div className="text-lavenderGray">
                                <AppIcon
                                  src="/assets/sheet-icon.svg#id"
                                  width={14}
                                  height={14}
                                />
                              </div>
                              <span className="line-clamp-1 break-all">
                                {t.title}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                  {templateError && (
                    <p className="mt-1 text-sm text-red-500">{templateError}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <LimitPopup
        isOpen={isLimitPopupOpen}
        onClose={() => setIsLimitPopupOpen(false)}
        className="w-[480px]"
        title="Envie de réutiliser vos modèles de notifications ?"
      >
        <div>
          <p>Passez au niveau supérieur et simplifiez votre communication.</p>
        </div>
      </LimitPopup>
    </div>
  );
};

export default NotificationSelectPopup;
