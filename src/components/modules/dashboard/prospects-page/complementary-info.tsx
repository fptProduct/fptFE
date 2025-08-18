import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

interface ComplementaryInfoProps {
  onShowEditForm?: () => void;
}

const ComplementaryInfo = ({ onShowEditForm }: ComplementaryInfoProps) => {
  return (
    <div className={cn("pagination-background rounded-lg p-3")}>
      <h4 className="text-base font-semibold">Information complémentaire</h4>

      <div className="mt-3">
        <div className="flex flex-col space-y-1 px-3 text-lavenderGray">
          <span className="text-sm font-medium">Entreprise</span>
          <span className="text-sm font-medium">Adresse</span>
          <span className="text-sm font-medium">Siret</span>
          <span className="text-sm font-medium">Poste</span>
          <span className="text-sm font-medium">Société</span>
          <span className="text-sm font-medium">Lien web</span>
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

export default ComplementaryInfo;
