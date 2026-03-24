import { useEffect, useMemo, useState } from "react";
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
import { GlowaveActions } from "@/services/glowave/actions";
import { GlowaveTemplates } from "@/services/glowave/types";
import { useMembershipStore } from "@/services/membership/stores";

import CreateModelPopup from "./create-model-popup";

type Step = "choice" | "createGlowave";

interface SelectPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelectOption?: (mode: "glowave" | "model") => void;
}

const OPTIONS = [
  {
    icon: "/assets/user-icon.svg#id",
    title: "Créer une GloWave Profile",
    desc: "Créez votre GloWave Profile à partir de zéro ou en utilisant un modèle existant.",
    to: `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=glowave`,
  },
  {
    icon: "/assets/widget.svg#id",
    title: "Créer un modèle",
    desc: "Créez un modèle pour vos équipes et gérez les GloWave Profiles de vos collaborateurs.",
    to: `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=model`,
  },
];

const CREATE_GLOWAVE_OPTIONS = [
  {
    icon: "/assets/user-icon.svg#id",
    title: "À partir de zéro",
    desc: "Créez votre GloWave Profile à partir de zéro",
  },
  {
    icon: "/assets/group-user-icon.svg#id",
    title: "Depuis un modèle",
    desc: "Créez votre GloWave Profile en utilisant un modèle existant.",
  },
];

const SelectPopup = ({
  isOpen = false,
  onClose,
  onSelectOption,
}: SelectPopupProps) => {
  const navigate = useNavigate();
  const handleError = useHandleError();
  const [step, setStep] = useState<Step>("choice");
  const [showCreateModelPopup, setShowCreateModelPopup] = useState(false);
  const [templates, setTemplates] = useState<GlowaveTemplates[]>([]);
  const [isLoadingTemplates, setIsLoadingTemplates] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [templateError, setTemplateError] = useState("");
  const [templateSelectOpen, setTemplateSelectOpen] = useState(false);
  const [templateSearch, setTemplateSearch] = useState("");
  const [isLimitPopupOpen, setIsLimitPopupOpen] = useState(false);
  const { tier } = useMembershipStore();

  const selectedTemplateName = selectedTemplateId
    ? (templates.find((t) => t._id === selectedTemplateId)?.templateName ?? "")
    : "Aucun";

  const filteredTemplates = useMemo(() => {
    if (!templateSearch.trim()) return templates;
    const q = templateSearch.toLowerCase().trim();
    return templates.filter((t) =>
      (t.templateName || "").toLowerCase().includes(q),
    );
  }, [templates, templateSearch]);

  useEffect(() => {
    if (!isOpen) {
      setStep("choice");
      setSelectedTemplateId("");
      setTemplateError("");
      setTemplateSelectOpen(false);
      setTemplateSearch("");
      setIsLimitPopupOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || step !== "createGlowave") return;
    let cancelled = false;
    const fetchTemplates = async () => {
      try {
        setIsLoadingTemplates(true);
        const res = await GlowaveActions.GetGlowaveTemplates({
          limit: 50,
          page: 1,
          isPublished: true,
          q: "",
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
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only fetch when popup step changes; handleError is stable enough for catch
  }, [isOpen, step]);

  if (!isOpen) return null;

  const onAddModel = () => {
    if (tier === "FREE" || tier === "BASIC") {
      setIsLimitPopupOpen(true);
      return false;
    }
    return true;
  };

  const handleOptionClick = (idx: number) => {
    if (onSelectOption) {
      onSelectOption(idx === 0 ? "glowave" : "model");
    }

    if (idx === 1) {
      const canOpen = onAddModel();
      if (canOpen) setShowCreateModelPopup(true);
    } else {
      setStep("createGlowave");
      setSelectedTemplateId("");
      setTemplateError("");
    }
  };

  const handleCreateGlowaveOptionClick = (idx: number) => {
    if (idx === 0) {
      navigate(OPTIONS[0].to);
      onClose?.();
      return;
    }
    if (idx === 1) {
      if (!selectedTemplateId) {
        setTemplateError("Veuillez sélectionner un modèle.");
        return;
      }
      setTemplateError("");
      const queryParams = new URLSearchParams({
        mode: "glowave",
        use_template: "true",
        glowave_template_id: selectedTemplateId,
      });
      navigate(
        `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
        {
          state: {
            glowaveTemplateId: selectedTemplateId,
          },
        },
      );
      onClose?.();
    }
  };

  const handleBack = () => {
    setStep("choice");
    setSelectedTemplateId("");
    setTemplateError("");
    setTemplateSelectOpen(false);
  };

  const handleClose = () => {
    setStep("choice");
    setSelectedTemplateId("");
    setTemplateError("");
    setTemplateSelectOpen(false);
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-[500px] rounded-xl bg-darkGrape/50 p-6 backdrop-blur-md">
        {step === "choice" ? (
          <>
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
              {OPTIONS.map((option, idx) => (
                <Choice
                  key={option.title}
                  icon={option.icon}
                  title={option.title}
                  desc={option.desc}
                  onClick={() => handleOptionClick(idx)}
                  className="rounded-[9px] p-3 transition-colors duration-200 hover:bg-white/10"
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <button
                onClick={handleBack}
                className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
              >
                <AppIcon
                  src="/assets/chevron-left.svg#id"
                  width={6}
                  height={14}
                />
              </button>
              <h2 className="text-xl font-medium text-white">
                Créer une GloWave Profile
              </h2>
              <button
                onClick={handleClose}
                className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
              >
                <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {CREATE_GLOWAVE_OPTIONS.map((option, idx) => (
                <div key={option.title}>
                  <Choice
                    icon={option.icon}
                    title={option.title}
                    desc={option.desc}
                    onClick={() => handleCreateGlowaveOptionClick(idx)}
                    className="rounded-[9px] p-3 transition-colors duration-200 hover:bg-white/10"
                  />
                  {idx === 1 && (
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
                              isLoadingTemplates &&
                                "cursor-not-allowed opacity-60",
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
                                onChange={(e) =>
                                  setTemplateSearch(e.target.value)
                                }
                                placeholder="Rechercher"
                                className="w-full bg-transparent outline-none placeholder:text-white/60"
                              />
                            </div>
                            <div className="px-[10px]">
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
                                      src="/assets/group-user-icon.svg#id"
                                      width={14}
                                      height={14}
                                    />
                                  </div>
                                  <span className="line-clamp-1 break-all">
                                    {t.templateName}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                      {templateError && (
                        <p className="mt-1 text-sm text-red-500">
                          {templateError}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <CreateModelPopup
        isOpen={showCreateModelPopup}
        onClose={() => {
          setShowCreateModelPopup(false);
          onClose?.();
        }}
        onBack={() => {
          setShowCreateModelPopup(false);
        }}
      />

      <LimitPopup
        isOpen={isLimitPopupOpen}
        onClose={() => setIsLimitPopupOpen(false)}
      >
        <div>
          <p>La création de modèles est réservée à l'offre Business.</p>
          <p>Activez-la pour optimiser la gestion de vos GloWave.</p>
        </div>
      </LimitPopup>
    </div>
  );
};

export default SelectPopup;
