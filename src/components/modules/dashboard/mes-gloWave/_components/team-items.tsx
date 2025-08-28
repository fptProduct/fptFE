import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import CommonButton from "@/components/common/button";
import CardNotification from "@/components/common/card-notification";

import Pen from "@/assets/pen-icon.svg";
import Save from "@/assets/save.svg";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

import Tag from "../../notifications-page/tag";

export interface TeamCardProps {
  name: string;
  count: number;
  id: string;
  slug: string;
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
          glowaveId: id,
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
              <h3 className="text-lg font-medium text-white">{name}</h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Tag quantity={count} />
            <div
              className="relative z-10 flex cursor-pointer gap-1"
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(id);
                toast.success("ID copié");
              }}
            >
              <p className="xl line-clamp-1 w-max break-all text-xs text-lavenderGray xl:w-[140px]">
                {id}
              </p>
              <img src={Save} alt="save" className="size-[14px]" />
            </div>
          </div>

          <div className="relative">
            <CommonButton
              variant="secondary"
              className="mt-3 w-full"
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
            >
              <img src={Pen} alt="pen" />
              <p className="text-base">Modifier</p>
            </CommonButton>
          </div>
        </div>
      </CardNotification>
    </div>
  );
};

export default TeamCard;
