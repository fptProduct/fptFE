import Choice from "@/components/app/popup-gen-me/components/choice";

import Close from "@/assets/Close.svg";
import Simple from "@/assets/Simple.svg";
import UserIcon from "@/assets/user-icon.svg";
import { RouteNames } from "@/services/app/route-names";

interface SelectPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const OPTIONS = [
  {
    icon: UserIcon,
    title: "Créer une GloWave",
    desc: "Créez votre GloWave à partir de zéro ou en utilisant un modèle existant.",
    to: `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}`,
  },
  {
    icon: Simple,
    title: "Créer un modèle",
    desc: "Créez un modèle pour vos équipes et gérez les GloWave de vos collaborateurs.",
    to: "/create-model",
  },
];

const SelectPopup = ({ isOpen = false, onClose }: SelectPopupProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Popup Content */}
      <div className="relative w-full max-w-[500px] rounded-[12px] bg-darkGrape/50 p-6 backdrop-blur-md">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-medium text-white">
            Que souhaitez-vous créer ?
          </h2>
          <button
            onClick={onClose}
            className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          >
            <img src={Close} className="size-4" />
          </button>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {OPTIONS.map((option) => (
            <Choice
              key={option.title}
              icon={option.icon}
              title={option.title}
              desc={option.desc}
              onClick={() => {
                window.location.href = option.to;
                onClose?.();
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SelectPopup;
