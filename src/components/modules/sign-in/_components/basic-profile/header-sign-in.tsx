import { useNavigate } from "react-router";

import Logo from "@/assets/Logo-1.svg";
import { cn } from "@/lib/utils";
import { Logout } from "@/services/app/logout";
import { RouteNames } from "@/services/app/route-names";

interface HeaderSignInProps {
  email?: string;
  className?: string;
  isInCheckoutStep?: boolean;
  handleNavigatePricing?: () => void;
}

const HeaderSignIn = ({
  email = "",
  className = "",
  isInCheckoutStep = false,
  handleNavigatePricing,
}: HeaderSignInProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Logout();
    navigate(RouteNames.SignIn);
  };

  return (
    <header
      className={cn(
        "flex items-center justify-between border-b border-GunmetalGray bg-blackViolet p-4 md:border-none md:p-4",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <img src={Logo} className="h-6" alt="" />
        <span className="text-sm font-medium text-lavenderGray">{email}</span>
      </div>
      <div className="gap-2 flex-center">
        <button
          className="text-sm font-medium text-lavenderGray transition-colors hover:text-white"
          onClick={() => {
            if (isInCheckoutStep) {
              handleNavigatePricing?.();
            } else {
              handleLogout();
            }
          }}
        >
          {isInCheckoutStep ? "Changer l’abonnement" : "Se déconnecter"}
        </button>
      </div>
    </header>
  );
};

export default HeaderSignIn;
