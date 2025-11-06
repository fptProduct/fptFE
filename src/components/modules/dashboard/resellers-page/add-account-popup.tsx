import { useState } from "react";

import { useUserStores } from "@/services/user/stores";

import ChooseCreationMode from "./choose-creation-mode";
import ResellerAccount from "./reseller-account";
import { TabType } from ".";

interface AddAccountPopupProps {
  onClose: () => void;
  setActiveTab: (tab: TabType) => void;
  onSuccess?: () => void;
}
const AddAccountPopup = ({
  onClose,
  setActiveTab,
  onSuccess,
}: AddAccountPopupProps) => {
  const user = useUserStores((state) => state.user!);
  const [isChoosingCreationMode, setIsChoosingCreationMode] = useState(false);
  const [impersonationToken, setImpersonationToken] = useState("");

  return (
    <div className="fixed inset-0 z-50 h-screen bg-blackViolet">
      <div className="flex justify-between px-[15px] py-[18px]">
        <div className="flex items-center gap-[10px]">
          <img src="/assets/logo-color.svg#id" alt="" className="size-6" />
          <p className="text-sm font-medium text-lavenderGray">{user.email}</p>
        </div>

        <button
          className="text-sm font-medium text-lavenderGray"
          onClick={onClose}
        >
          Retour
        </button>
      </div>
      <div className="flex h-[calc(100vh-60px)] w-full items-center justify-center overflow-auto">
        {!isChoosingCreationMode ? (
          <ResellerAccount
            setIsChoosingCreationMode={setIsChoosingCreationMode}
            onSuccess={onSuccess}
            setImpersonationToken={setImpersonationToken}
          />
        ) : (
          <ChooseCreationMode
            onClose={onClose}
            setActiveTab={setActiveTab}
            impersonationToken={impersonationToken}
          />
        )}
      </div>
    </div>
  );
};

export default AddAccountPopup;
