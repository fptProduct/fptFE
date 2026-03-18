import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";
import CloseButton from "@/components/common/close-button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import Save from "@/assets/save.svg";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { GlowaveActions } from "@/services/glowave/actions";
import { useFieldDisabled } from "@/utils/disable-lock-role";

import Tag from "../../notifications-page/tag";

export interface TeamCardProps {
  name: string;
  count: number;
  id: string;

  glowaveTemplateIdFormat: string;
  // Selection props (controlled by parent)
  isSelected?: boolean;
  selectionMode?: boolean;
  onToggleSelect?: (id: string) => void;
}

const TeamCard = ({
  name,
  count,
  id,
  glowaveTemplateIdFormat,
  isSelected,
  onToggleSelect,
}: TeamCardProps) => {
  const navigate = useNavigate();
  const { isUser } = useFieldDisabled({});
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [attachedGlowaveNames, setAttachedGlowaveNames] = useState<
    string[] | null
  >(null);
  const [isLoadingAttached, setIsLoadingAttached] = useState(false);

  // Lazy-load attached glowaves when popover opens
  useEffect(() => {
    const load = async () => {
      try {
        setIsLoadingAttached(true);
        const res = await GlowaveActions.GetGlowaveWithTemplate();
        const templateEntry = res.payload.find(
          (item) => item.type === "template" && item.id === id,
        );
        const names =
          templateEntry?.glowaves?.map((g) => g.name).filter(Boolean) ?? [];
        setAttachedGlowaveNames(names);
      } catch (error) {
        // Silent fail but keep UX responsive
        console.log(error);
        setAttachedGlowaveNames([]);
      } finally {
        setIsLoadingAttached(false);
      }
    };
    if (isPopoverOpen && attachedGlowaveNames === null) {
      load();
    }
  }, [isPopoverOpen, attachedGlowaveNames, id]);

  const onEdit = () => {
    const queryParams = new URLSearchParams({
      mode: "model",
      edit: "true",
      glowave_template_id: id,
    });

    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
    );
  };

  const onUse = () => {
    const queryParams = new URLSearchParams({
      mode: "glowave",
      use_template: "true",
      glowave_template_id: id,
    });
    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
      {
        state: {
          glowaveTemplateId: id,
        },
      },
    );
  };

  return (
    <div
      onClick={() => onToggleSelect?.(id)}
      className={cn(
        "cursor-pointer rounded-[14px] border-2 transition-colors",
        isSelected ? "border-blueViolet" : "border-transparent",
      )}
    >
      <CardGradient className="p-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="line-clamp-1 text-lg font-medium text-white">
                {name}
              </h3>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <div
                  className="cursor-pointer"
                  onClick={(e) => {
                    // prevent parent selection toggle
                    e.stopPropagation();
                  }}
                >
                  <Tag quantity={count} />
                </div>
              </PopoverTrigger>
              <PopoverContent
                className="background-calendar card-border-3 filter-blur w-[232px] rounded-xl p-3 text-white"
                align="start"
                side="bottom"
                sideOffset={4}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <p className="text-base font-medium">
                    GloWave Profile rattaché
                  </p>
                  <CloseButton
                    onClose={() => setIsPopoverOpen(false)}
                    className="bg-[#FFFFFF1F]"
                  />
                </div>

                <div className="mt-3 max-h-[400px] overflow-y-auto scrollbar-hide">
                  {isLoadingAttached ? (
                    <p className="text-sm font-medium text-lavenderGray">
                      Chargement…
                    </p>
                  ) : attachedGlowaveNames &&
                    attachedGlowaveNames.length > 0 ? (
                    <ul className="flex flex-col gap-2">
                      {attachedGlowaveNames.map((name, index) => (
                        <li
                          key={index}
                          className="rounded-md p-[6px] text-sm font-medium text-lavenderGray hover:bg-lavenderGray/10"
                        >
                          {name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm font-medium text-lavenderGray">
                      Aucune GloWave Profile
                    </p>
                  )}
                </div>
              </PopoverContent>
            </Popover>
            <div
              className="relative z-10 flex cursor-pointer items-center gap-1"
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(glowaveTemplateIdFormat);
                toast.success("ID copié");
              }}
            >
              <p className="text-xs text-lavenderGray">
                {glowaveTemplateIdFormat}
              </p>
              <img src={Save} alt="save" className="size-[14px]" />
            </div>
          </div>

          <div className="mt-3 flex flex-row gap-2">
            <CommonButton
              variant="quaternary"
              className="flex-1"
              classNameContent="gap-1"
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
            >
              <div className="text-quaternary">
                <AppIcon
                  src="/assets/edit-icon.svg#id"
                  width={16}
                  height={16}
                />
              </div>
              <span className="text-quaternary text-base">Modifier</span>
            </CommonButton>

            <CommonButton
              variant="secondary"
              className="flex-1"
              disabled={isUser}
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.stopPropagation();
                onUse();
              }}
            >
              <AppIcon
                src="/assets/arrow-right-2-icon.svg#id"
                width={16}
                height={16}
                className="mt-[1px]"
              />
              <span className="text-sm">Utiliser ce modèle</span>
            </CommonButton>
          </div>
        </div>
      </CardGradient>
    </div>
  );
};

export default TeamCard;
