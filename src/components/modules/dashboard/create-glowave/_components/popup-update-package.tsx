import { useNavigate } from "react-router";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import { RouteNames } from "@/services/app/route-names";

interface PopupUpdatePackageProps {
  onClose?: () => void;
}

const PopupUpdatePackage = ({ onClose }: PopupUpdatePackageProps) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`${RouteNames.Billing}?tab=subscription`);
  };
  return (
    <div className="background-calendar card-border-7 filter-blur rounded-xl p-3">
      <h3 className="relative text-center text-xl font-semibold">
        Mise à niveau requise.
        <CloseButton
          className="card-social absolute right-1 top-1"
          onClose={onClose}
        />
      </h3>

      <CommonButton
        className="mt-[30px] w-full text-base font-normal"
        onClick={handleClick}
      >
        Changer mon abonnement
      </CommonButton>
    </div>
  );
};

export default PopupUpdatePackage;
