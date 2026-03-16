import { useNavigate } from "react-router";

import Choice from "@/components/app/popup-gen-me/components/choice";
import TitleCommon from "@/components/common/title";

import { AppActions } from "@/services/app/actions";
import { RouteNames } from "@/services/app/route-names";

import { TabType } from ".";

interface ChooseCreationModeProps {
  onClose: () => void;
  setActiveTab: (tab: TabType) => void;
  impersonationToken: string;
}
const ChooseCreationMode = ({
  onClose,
  setActiveTab,
  impersonationToken,
}: ChooseCreationModeProps) => {
  const queryParams = new URLSearchParams(location.search);
  const navigate = useNavigate();

  const onChoose = (type: string) => {
    AppActions.setAdminToken(AppActions.getAccessToken() || "");
    AppActions.setAdminReturnPath(RouteNames.Resellers);
    AppActions.setAccessToken(impersonationToken);

    if (type === "glowave") {
      window.location.href = "/mes-gloWave/create?mode=glowave";
      return;
    }

    if (type === "model") {
      window.location.href = "/mes-gloWave/create?mode=model";
      return;
    }
  };

  return (
    <div className="h-max max-h-full w-[500px] px-5 sm:px-0">
      <TitleCommon
        title="Choisir votre mode de création !"
        className="mx-auto max-w-[441px] text-center text-[48px] leading-[52px]"
      />
      <p className="mt-[10px] text-center text-sm font-medium text-lavenderGray">
        Choisissez une des trois options ci-dessous.
      </p>

      <div className="mt-[30px] space-y-3">
        <Choice
          icon={"/assets/logo.svg#id"}
          title="Créer une GloWave Profile"
          desc="Créez votre GloWave Profile à partir de zéro."
          onClick={() => {
            onChoose("glowave");
          }}
        />
        <Choice
          icon={"/assets/dashboard-icon.svg#id"}
          title="Créer un modèle"
          desc="Créez un modèle pour vos équipes et gérez les GloWave Profiles de vos collaborateurs."
          onClick={() => {
            onChoose("model");
          }}
        />
        <Choice
          icon={"/assets/user-icon.svg#id"}
          title="Inviter le revendeur"
          desc="Invitation au revendeur pour la création avec étape de sa GloWave."
          onClick={() => {
            queryParams.set("tab", "resellers");
            navigate(`${RouteNames.Resellers}?${queryParams.toString()}`, {
              replace: true,
            });
            setActiveTab("resellers");
            onClose();
          }}
        />
      </div>
    </div>
  );
};

export default ChooseCreationMode;
