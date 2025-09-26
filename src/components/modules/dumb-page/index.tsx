import { useState } from "react";

import Packages from "@/components/app/popup-subcription/components/packages";
import TableBenefitPackages from "@/components/app/popup-subcription/components/table-benefit-packages";

import ButtonNavigate from "../dashboard/_components/button-navigate";

const FEATURES_FREE = [
  "1 GloWave publiée",
  "Application PWA",
  "1 utilisateur",
  "Personnalisation de l'application",
  "2 liens en bio + 3 widgets",
  "50 prospects",
  "Cagnotte parrainage",
];

const FEATURES_BASIC = [
  "Toutes les fonctionnalitées de Free +",
  "GloWave publiées illimitées",
  "Utilisateurs illimités",
  "5 liens en bio + 5 widgets",
  "Prospects illimités",
  "Création d'un modèle",
  "Personnalisation de l'icône de l'application",
  "Statistiques",
  "Gestion d'équipe",
];

const FEATURES_PREMIUM = [
  "Toutes les fonctionnalitées de Basic +",
  "Lien en bio illimités",
  "Widgets illimités",
  "Création de modèle illimités",
  "Notification illimités",
  "Programmé l'envoi de la notification",
];

type TabType = "Monthly" | "Annually";

const tabs = [
  { id: "Monthly" as TabType, label: "Mensuellement" },
  { id: "Annually" as TabType, label: "Annuellement" },
];

const DumbPage = () => {
  const [activeTab, setActiveTab] = useState<TabType>("Monthly");

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };
  return (
    <div className="">
      {/* button navigate */}
      <div className="mx-auto flex h-[42px] w-[295px] items-center rounded-full border-2 border-lightGray p-1">
        {tabs.map((tab) => (
          <ButtonNavigate
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            isActive={activeTab === tab.id}
            className="h-[34px] w-full"
          >
            {tab.label}
          </ButtonNavigate>
        ))}
      </div>

      <div className="flex gap-6 p-6">
        {/* Packages Free */}
        <Packages
          title="Free"
          price="0"
          description="pour toujours"
          buttonText="Commencer"
          features={FEATURES_FREE}
          className="h-[650px] flex-1"
        />
        {/* Packages Basic */}
        {activeTab === "Monthly" ? (
          <Packages
            title="Basic"
            price="4,95"
            description="/mois"
            buttonText="Essai gratuit"
            features={FEATURES_BASIC}
            className="h-[650px] flex-1"
            type="basic"
          />
        ) : (
          <Packages
            title="Basic"
            badge="2 mois offerts"
            price="4,13"
            description="/mois"
            subDescription="Prélèvement annuel de 49,50€"
            buttonText="Essai gratuit"
            features={FEATURES_BASIC}
            className="h-[650px] flex-1"
            type="basic"
          />
        )}
        {/* Packages Premium */}
        <div className="banner-gradient flex h-[700px] flex-1 -translate-y-12 flex-col rounded-[26px] bg-red-500 p-[2px]">
          <span className="mx-auto block pb-[10px] pt-3 text-base font-medium text-white">
            Essayez-le sans carte de crédit !
          </span>
          {activeTab === "Monthly" ? (
            <Packages
              title="Premium"
              price="8,95"
              description="/mois"
              buttonText="Essai gratuit"
              features={FEATURES_PREMIUM}
              className="flex-1 !bg-black"
              type="premium"
            />
          ) : (
            <Packages
              title="Premium"
              badge="2 mois offerts"
              price="7,46"
              description="/mois"
              subDescription="Prélèvement annuel de 89,50€"
              buttonText="Essai gratuit"
              features={FEATURES_PREMIUM}
              className="flex-1 !bg-black"
              type="premium"
            />
          )}
        </div>
      </div>
      {/* Contact us */}
      <div className="card-border-5 background-card-4 flex items-center justify-between rounded-[26px] p-6 backdrop-blur-[104px] backdrop-filter">
        <div>
          <h3 className="text-2xl font-semibold text-white">
            Agence ou entreprise
          </h3>

          <p className="pt-3 text-sm font-medium text-white">
            Chaque grande équipe porte de grands objectifs.
            <br />
            Nous transformons cette vision en un plan sur mesure pour écrire la
            suite de votre histoire.
          </p>
        </div>

        <button className="background-iphone card-border-8 rounded-xl px-[75px] py-2">
          Contactez-nous
        </button>
      </div>
      {/* Button contact us */}
      <div className="flex justify-center">
        <button className="background-iphone card-border-8 group mb-[30px] mt-[75px] flex gap-[10px] rounded-xl px-[18px] py-2 transition-all duration-300 hover:scale-90">
          <span>Comparer les plans</span>
          <img
            src="/assets/arrow-button-icon.svg"
            alt=""
            className="transition-opacity duration-300 group-hover:hidden"
          />
        </button>
      </div>

      <TableBenefitPackages />
    </div>
  );
};

export default DumbPage;
