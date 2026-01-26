// import { useNavigate } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

// import { RouteNames } from "@/services/app/route-names";

const KycSuccessPage = () => {
  // const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mx-auto mb-3 flex size-16 items-center justify-center">
        <AppIcon src="/assets/check-icon-1.svg" width={44} height={44} />
      </div>

      <TitleCommon
        title="Vérification KYC réussie"
        className="mb-3 text-[34px]"
      />

      <p className="max-w-xl text-base text-lavenderGray">
        Votre identité est validée. Vous pouvez maintenant revenir sur votre
        espace Glowave pour poursuivre vos actions.
      </p>

      <CommonButton
        className="mt-8 w-full max-w-xs"
        // onClick={() => navigate(RouteNames.Sponsorship)}
      >
        Revenir au parrainage
      </CommonButton>
    </div>
  );
};

export default KycSuccessPage;
