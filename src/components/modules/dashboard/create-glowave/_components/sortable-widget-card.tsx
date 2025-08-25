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
  };
  onDelete?: () => void;
  onEdit?: (widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
  }) => void;
}

export default function SortableWidgetCard({
  id,
  widget,
  onDelete,
  onEdit,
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
      {...attributes}
      {...listeners}
      className={`cursor-grab active:cursor-grabbing ${isDragging ? "shadow-lg" : ""}`}
    >
      <SavedWidgetCard widget={widget} onDelete={onDelete} onEdit={onEdit} />
    </div>
  );
}
