import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardNotification from "@/components/common/card-notification";

import Save from "@/assets/save.svg";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

import Tag from "../../notifications-page/tag";

export interface TeamCardProps {
  name: string;
  count: number;
  id: string;
  slug: string;
  glowaveTemplateId: string;
  // Selection props (controlled by parent)
  isSelected?: boolean;
  selectionMode?: boolean;
  onToggleSelect?: (id: string) => void;
}

const TeamCard = ({
  name,
  count,
  id,
  slug,
  glowaveTemplateId,
  isSelected,
  onToggleSelect,
}: TeamCardProps) => {
  const navigate = useNavigate();

  const onEdit = () => {
    const queryParams = new URLSearchParams({
      mode: "model",
      edit: "true",
      team_id: slug,
    });

    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
      {
        state: {
          id: id,
          glowaveId: glowaveTemplateId,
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
      <CardNotification shadow>
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="line-clamp-1 text-lg font-medium text-white">
                {name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Tag quantity={count} />
            <div
              className="relative z-10 flex cursor-pointer gap-1"
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(glowaveTemplateId);
                toast.success("ID copié");
              }}
            >
              <p className="text-xs text-lavenderGray">{glowaveTemplateId}</p>
              <img src={Save} alt="save" className="size-[14px]" />
            </div>
          </div>

          <div className="mt-3 flex gap-3">
            <CommonButton
              variant="secondary"
              className="flex-1"
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
            >
              <AppIcon src="/assets/edit-icon.svg#id" width={16} height={16} />
              <span className="text-sm">Modifier</span>
            </CommonButton>

            <CommonButton
              variant="secondary"
              className="flex-1"
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.stopPropagation();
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
      </CardNotification>
    </div>
  );
};

export default TeamCard;
