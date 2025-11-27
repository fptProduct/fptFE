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
}

export default function SortableWidgetCard({
  id,
  widget,
  onDelete,
  onEdit,
  disabled = false,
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
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(disabled ? {} : attributes)}
      {...(disabled ? {} : listeners)}
      className={`${disabled ? "cursor-not-allowed opacity-50" : "cursor-grab active:cursor-grabbing"} ${isDragging ? "shadow-lg" : ""}`}
    >
      <SavedWidgetCard
        widget={widget}
        onDelete={disabled ? undefined : onDelete}
        onEdit={disabled ? undefined : onEdit}
        disabled={disabled}
      />
    </div>
  );
}
