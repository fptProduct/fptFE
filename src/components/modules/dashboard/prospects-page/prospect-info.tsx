import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import { cn } from "@/lib/utils";
import { Lead } from "@/services/team/types";

interface ProspectInfoProps {
  onShowEditForm?: () => void;
  onClose?: () => void;
  leadInfo: Lead | null;
}

const ProspectInfo = ({
  onShowEditForm,
  onClose,
  leadInfo,
}: ProspectInfoProps) => {
  return (
    <div className={cn("pagination-background rounded-lg p-3")}>
      <div className="flex items-center justify-between">
        <h4 className="text-base font-semibold">Information du prospects</h4>
        <CloseButton onClose={onClose} />
      </div>
      <div className="mt-3">
        <div className="space-y-1 px-3 text-lavenderGray">
          <div className="flex items-center gap-1">
            <AppIcon src="/assets/user-icon.svg#id" width={14} height={14} />
            <span className="text-sm font-medium">
              {leadInfo?.firstName + " " + leadInfo?.lastName}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <AppIcon src="/assets/phone-icon.svg#id" width={14} height={14} />
            <span className="text-sm font-medium">{leadInfo?.phoneNumber}</span>
          </div>
          <div className="flex items-center gap-1">
            <AppIcon src="/assets/email-icon.svg#id" width={14} height={14} />
            <span className="text-sm font-medium">{leadInfo?.email}</span>
          </div>
          <div className="flex items-center gap-1">
            <AppIcon
              src="/assets/address-house-icon.svg#id"
              width={14}
              height={14}
            />
            <span className="text-sm font-medium">{leadInfo?.address}</span>
          </div>

          <div className="flex items-center gap-1">
            <AppIcon src="/assets/map-icon.svg#id" width={14} height={14} />
            <span className="text-sm font-medium">
              {leadInfo?.meetingAddress}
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

export default ProspectInfo;
