import React from "react";

import Overlay from "@/components/common/overlay";

import { cn } from "@/lib/utils";

import DeleteCard from "./delete-card";

interface CommonLogoutProps {
  isOpenLogout: boolean;
  setIsOpenLogout: React.Dispatch<React.SetStateAction<boolean>>;
  onLogout: () => void;
}
const CommonLogout = ({
  isOpenLogout,
  setIsOpenLogout,
  onLogout,
}: CommonLogoutProps) => {
  return (
    <>
      <Overlay
        isOpen={isOpenLogout}
        onClose={() => setIsOpenLogout(false)}
        className="z-[9999]"
      />
      <DeleteCard
        className={cn(
          "fixed left-1/2 top-1/2 z-[10000] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
          isOpenLogout ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        title="Se déconnecter du compte"
        onClose={() => setIsOpenLogout(false)}
        handleDelete={onLogout}
        titleButton="Oui, se déconnecter"
      />
    </>
  );
};

export default CommonLogout;
