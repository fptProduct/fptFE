import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import SavedWidgetCard from "./saved-widget-card";
import { type WidgetItem } from "./types";

interface SortableWidgetCardProps {
  id: number;
  widget: WidgetItem;
  onDelete?: () => void;
  onEdit?: (widget: WidgetItem) => void;
  disabled?: boolean;
  disableDrag?: boolean;
  onToggleDeletePopup?: (open: boolean) => void;
  onToggleLock?: (widget: WidgetItem) => void;
  isModel?: boolean;
}

export default function SortableWidgetCard({
  id,
  widget,
  onDelete,
  onEdit,
  disabled = false,
  disableDrag = false,
  onToggleDeletePopup,
  onToggleLock,
  isModel,
}: SortableWidgetCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    animateLayoutChanges: () => false,
  });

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
      className={`${disabled || disableDrag ? "cursor-not-allowed" : "cursor-grab active:cursor-grabbing"} ${isDragging ? "shadow-lg" : ""}`}
    >
      <SavedWidgetCard
        widget={widget}
        onToggleDeletePopup={onToggleDeletePopup}
        onDelete={disabled ? undefined : onDelete}
        onEdit={disabled ? undefined : onEdit}
        disabled={disabled}
        onToggleLock={disabled ? undefined : onToggleLock}
        isModel={isModel}
      />
    </div>
  );
}
