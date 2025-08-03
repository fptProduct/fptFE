import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

interface NoteInfoProps {
  onShowEditForm?: () => void;
}

const NoteInfo = ({ onShowEditForm }: NoteInfoProps) => {
  return (
    <div className={cn("pagination-background rounded-[8px] p-3")}>
      <h4 className="text-base font-semibold">Note</h4>
      <div className="mt-3">
        <div className="px-3">
          <p className="text-sm font-medium">Aucune note</p>
        </div>

        <CommonButton
          variant="secondary"
          className="mt-3 w-full"
          onClick={onShowEditForm}
        >
          <AppIcon src="/assets/edit-icon.svg" width={18} height={18} />
          <span className="text-base">Modifier</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default NoteInfo;
