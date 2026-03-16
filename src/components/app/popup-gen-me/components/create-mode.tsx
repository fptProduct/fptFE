import TitleCommon from "@/components/common/title";

import Choice from "./choice";

interface CreateModeProps {
  onNext: () => void;
  onSkipToNameMode: () => void;
}

const CreateMode = ({ onNext, onSkipToNameMode }: CreateModeProps) => {
  return (
    <div className="mx-auto mt-[68px] flex flex-col items-center px-[30px] md:mt-[15px] md:max-w-[560px]">
      <TitleCommon
        title="Choisir votre mode de création !"
        className="text-center text-[34px] font-bold leading-none md:text-5xl"
      />
      <p className="mt-[10px] text-sm font-medium text-lavenderGray">
        Choisissez une des deux options ci-dessous.
      </p>
      <div className="mt-[30px] w-full space-y-3">
        <Choice
          icon={"/assets/user-icon.svg#id"}
          title="Créer une GloWave Profile"
          desc="Créez votre GloWave Profile à partir de zéro."
          onClick={onNext}
        />
        <Choice
          icon={"/assets/dashboard-icon.svg#id"}
          title="Créer un modèle"
          desc="Créez un modèle pour vos équipes et gérez les GloWave Profiles de vos collaborateurs."
          onClick={onSkipToNameMode}
        />
      </div>
    </div>
  );
};

export default CreateMode;
