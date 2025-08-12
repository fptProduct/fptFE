import AppIcon from "@/components/app/app-icon";
import CardNotification from "@/components/common/card-notification";

interface SavedWidgetCardProps {
  widget: {
    icon: string;
    name: string;
    url: string;
  };
  onDelete?: () => void;
  onEdit?: (widget: { icon: string; name: string; url: string }) => void;
}

const SavedWidgetCard = ({
  widget,
  onDelete,
  onEdit,
}: SavedWidgetCardProps) => {
  return (
    <>
      <CardNotification classNameContent="!p-0">
        <div className="relative z-10 flex cursor-pointer items-center justify-between rounded-xl p-3 [box-shadow:0px_0px_30px_0px_#6600ff33_inset]">
          {/* Left side - Drag handle and content */}
          <div className="flex items-center gap-3">
            {/* Drag handle */}
            <AppIcon
              src="/assets/drag-drop-icon.svg#id"
              width={18}
              height={66}
            />

            {/* icon */}
            <div className="text-lavenderGray">
              <AppIcon src={widget.icon} width={44} height={44} />
            </div>

            {/* Text content */}
            <div className="flex flex-col gap-1">
              <div
                className="flex w-max cursor-pointer items-center gap-2"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  onEdit?.(widget);
                }}
              >
                <span className="line-clamp-1 max-w-[100px] break-all text-sm font-medium text-white">
                  {widget.name}
                </span>
                <AppIcon
                  src="/assets/pencil-icon.svg#id"
                  width={16}
                  height={16}
                />
              </div>
              <div
                className="flex cursor-pointer items-center gap-2"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  onEdit?.(widget);
                }}
              >
                <span className="line-clamp-1 max-w-[160px] break-all text-sm font-medium text-lavenderGray">
                  {widget.url}
                </span>
                <AppIcon
                  src="/assets/pencil-icon-purple.svg#id"
                  width={16}
                  height={16}
                  className="text-lavenderGray"
                />
              </div>
              <div className="flex items-center gap-2 sm:hidden">
                <AppIcon
                  src="/assets/chart-icon.svg#id"
                  width={16}
                  height={15}
                />
                <span className="text-sm font-medium text-lavenderGray">
                  34 clicks
                </span>
              </div>
            </div>
          </div>

          {/* Right side - Stats and actions */}
          <div className="flex items-start gap-2">
            {/* Stats */}
            <div className="hidden items-center gap-2 sm:flex">
              <AppIcon src="/assets/chart-icon.svg#id" width={16} height={15} />
              <span className="text-sm font-medium text-lavenderGray">
                34 clicks
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2">
              <div
                onMouseDown={(e) => {
                  e.stopPropagation();
                  onEdit?.(widget);
                }}
              >
                <AppIcon src="/assets/dot-icon.svg#id" width={24} height={24} />
              </div>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                onPointerDown={(e) => {
                  e.stopPropagation();
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onDelete?.();
                }}
                className="input-gradient cusor-pointer input-border flex h-6 w-6 items-center justify-center rounded-md border transition-colors hover:bg-white/10"
              >
                <AppIcon src="/assets/close-2.svg#id" width={16} height={16} />
              </button>
            </div>
          </div>
        </div>
      </CardNotification>
    </>
  );
};

export default SavedWidgetCard;
