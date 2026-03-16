import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import Choice from "@/components/app/popup-gen-me/components/choice";

import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";

import CreateModelPopup from "./create-model-popup";

interface SelectPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelectOption?: (mode: "glowave" | "model") => void;
}

const OPTIONS = [
  {
    icon: "/assets/user-icon.svg#id",
    title: "Créer une GloWave Profile",
    desc: "Créez votre GloWave Profile à partir de zéro ou en utilisant un modèle existant.",
    to: `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=glowave`,
  },
  {
    icon: "/assets/widget.svg#id",
    title: "Créer un modèle",
    desc: "Créez un modèle pour vos équipes et gérez les GloWave Profiles de vos collaborateurs.",
    to: `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=model`,
  },
];

const SelectPopup = ({
  isOpen = false,
  onClose,
  onSelectOption,
}: SelectPopupProps) => {
  const navigate = useNavigate();
  const [showCreateModelPopup, setShowCreateModelPopup] = useState(false);
  const { tier } = useMembershipStore();

  if (!isOpen) return null;

  const onAddModel = () => {
    if (tier === "FREE") {
      toast.error(
        "Votre forfait Free ne permet pas de créer un modèle. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return false;
    }
    return true;
  };

  const handleOptionClick = (idx: number) => {
    const option = OPTIONS[idx];
    if (onSelectOption) {
      onSelectOption(idx === 0 ? "glowave" : "model");
    }

    if (idx === 1) {
      const canOpen = onAddModel();
      if (canOpen) setShowCreateModelPopup(true);
    } else {
      navigate(option.to);
      onClose?.();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Popup Content */}
      <div className="relative w-full max-w-[500px] rounded-xl bg-darkGrape/50 p-6 backdrop-blur-md">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-medium text-white">
            Que souhaitez-vous créer ?
          </h2>
          <button
            onClick={onClose}
            className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          >
            <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
          </button>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {OPTIONS.map((option, idx) => (
            <Choice
              key={option.title}
              icon={option.icon}
              title={option.title}
              desc={option.desc}
              onClick={() => {
                handleOptionClick(idx);
              }}
              className="rounded-[9px] p-3 transition-colors duration-200 hover:bg-white/10"
            />
          ))}
        </div>
      </div>

      {/* Create Model Popup */}
      <CreateModelPopup
        isOpen={showCreateModelPopup}
        onClose={() => {
          setShowCreateModelPopup(false);
          onClose?.();
        }}
        onBack={() => {
          setShowCreateModelPopup(false);
        }}
      />
    </div>
  );
};

export default SelectPopup;
