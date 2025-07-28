import { useNavigate } from "react-router";

import logoGlow from "@/assets/LogoGlowave.svg";
import union from "@/assets/Union.svg";
import { RouteNames } from "@/services/app/route-names";

const HeaderSignin = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(RouteNames.SignUp);
  };
  return (
    <header className="flex justify-between border-b border-GunmetalGray p-4 md:border-none">
      <div className="flex items-center gap-1">
        <img src={logoGlow} className="h-6 w-24" alt="logoGlow" />
      </div>
      <div className="gap-2 flex-center">
        <img src={union} className="size-4" alt="union" />

        <button
          className="text-sm text-white transition-colors"
          onClick={handleClick}
        >
          Créer un compte
        </button>
      </div>
    </header>
  );
};

export default HeaderSignin;
