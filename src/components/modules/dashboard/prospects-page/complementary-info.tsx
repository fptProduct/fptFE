import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";
import { Lead } from "@/services/team/types";

interface ComplementaryInfoProps {
  onShowEditForm?: () => void;
  leadInfo?: Lead | null;
}

const ComplementaryInfo = ({
  onShowEditForm,
  leadInfo,
}: ComplementaryInfoProps) => {
  return (
    <div className={cn("pagination-background rounded-lg p-3")}>
      <h4 className="text-base font-semibold">Information complémentaire</h4>

      <div className="mt-3">
        <div className="space-y-1 px-3 text-lavenderGray">
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">
              Entreprise: {leadInfo?.companyName || ""}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">
              Adresse: {leadInfo?.companyAddress || ""}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">
              Siret: {leadInfo?.companySiret || ""}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">
              Poste: {leadInfo?.companyPosition || ""}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium">
              Lien web: {leadInfo?.companyWeb || ""}
            </span>
          </div>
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
