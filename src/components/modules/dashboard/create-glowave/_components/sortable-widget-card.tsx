import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import SavedWidgetCard from "./saved-widget-card";

interface SortableWidgetCardProps {
  id: number;
  widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
    totalViews?: number;
    isShowTotalViews?: boolean;
  };
  onDelete?: () => void;
  onEdit?: (widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
  }) => void;
  disabled?: boolean;
  disableDrag?: boolean;
  onToggleDeletePopup?: (open: boolean) => void;
}

export default function SortableWidgetCard({
  id,
  widget,
  onDelete,
  onEdit,
  disabled = false,
  disableDrag = false,
  onToggleDeletePopup,
}: SortableWidgetCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: disableDrag ? undefined : transition,
    opacity: disableDrag ? 1 : isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(disabled || disableDrag ? {} : attributes)}
      {...(disabled || disableDrag ? {} : listeners)}
      className={`${disabled || disableDrag ? "cursor-not-allowed opacity-50" : "cursor-grab active:cursor-grabbing"} ${isDragging ? "shadow-lg" : ""}`}
    >
      <SavedWidgetCard
        widget={widget}
        onToggleDeletePopup={onToggleDeletePopup}
        onDelete={disabled ? undefined : onDelete}
        onEdit={disabled ? undefined : onEdit}
        disabled={disabled}
      />
    </div>
  );
}
