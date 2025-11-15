import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";
import { Lead } from "@/services/team/types";

interface NoteInfoProps {
  onShowEditForm?: () => void;
  leadInfo?: Lead | null;
}

const NoteInfo = ({ onShowEditForm, leadInfo }: NoteInfoProps) => {
  const note = leadInfo?.adminNotes?.[0] || "";

  return (
    <div className={cn("pagination-background rounded-lg p-3")}>
      <h4 className="text-base font-semibold">Note</h4>
      <div className="mt-3">
        <div className="px-3">
          {note ? (
            <p className="whitespace-pre-wrap text-sm font-medium">{note}</p>
          ) : (
            <p className="text-sm font-medium">Aucune note</p>
          )}
        </div>

        <CommonButton
          variant="secondary"
          className="mt-3 w-full"
          onClick={onShowEditForm}
        >
          <AppIcon src="/assets/edit-icon.svg#id" width={18} height={18} />
          <span className="text-base">Modifier</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default NoteInfo;
