import { useNavigate } from "react-router";

import Choice from "@/components/app/popup-gen-me/components/choice";
import TitleCommon from "@/components/common/title";

import { RouteNames } from "@/services/app/route-names";

import { TabType } from ".";

interface ChooseCreationModeProps {
  onClose: () => void;
  setActiveTab: (tab: TabType) => void;
}
const ChooseCreationMode = ({
  onClose,
  setActiveTab,
}: ChooseCreationModeProps) => {
  const queryParams = new URLSearchParams(location.search);
  const navigate = useNavigate();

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
          title="Créer une GloWave"
          desc="Créez votre GloWave à partir de zéro."
          onClick={() => {
            // TODO
          }}
        />
        <Choice
          icon={"/assets/dashboard-icon.svg#id"}
          title="Créer un modèle"
          desc="Créez un modèle pour vos équipes et gérez les GloWave de vos collaborateurs."
          onClick={() => {
            // TODO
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
