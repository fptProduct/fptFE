import React from "react";

const features = [
  "Profils GloWave 100 % personnalisables",
  "Application téléchargeable",
  "Envois de notifications Push illimités",
  "Gestion des rôles utilisateurs",
  "Édition centralisée des GloWave",
  "Modèles personnalisés & branding unifié",
  "QR code intégré et partage multicanal",
  "Centralisation des contacts récoltés",
  "Enrichissement des données de contacts",
  "Statistiques détaillées",
];

const InfoCard = () => {
  return (
    <div className="my-[30px] w-full rounded-[18px] border-[1.5px] border-[#FFFFFF1A] bg-[#1E1C24] p-3">
      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3">
            <img
              src="/src/assets/Vector.svg"
              alt="check"
              className="size-[18px]"
            />
            <span className="text-base text-white">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoCard;
