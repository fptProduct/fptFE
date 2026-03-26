type IconType = "check" | "whiteCheck" | "cancel";

type Feature = { text: string; icon: IconType };
type Category = { category: string; features: Feature[] };
type PackageColumn = { name: string; items: Category[] };

export const packagesData: PackageColumn[] = [
  {
    name: "Free",
    items: [
      {
        category: "GloWave Profile",
        features: [
          { text: "1 GloWave Profile", icon: "check" },
          { text: "Application PWA", icon: "check" },
          { text: "Widget et lien illimité", icon: "check" },
          { text: "Personnalisation", icon: "check" },
          { text: "Ajout de répertoire", icon: "check" },
          { text: "Partage illimité", icon: "check" },
          { text: "Échange de coordonnées", icon: "cancel" },
          { text: "Personnalisation icône application", icon: "cancel" },
          { text: "Création de modèle", icon: "cancel" },
        ],
      },
      {
        category: "GloWave Profile - Notification Push",
        features: [
          { text: "Historique", icon: "cancel" },
          { text: "Envoi groupé", icon: "cancel" },
          { text: "Envoi de notifications push", icon: "cancel" },
          { text: "Création de modèle", icon: "cancel" },
          { text: "Programmer l'envoi d'une notification", icon: "cancel" },
        ],
      },
      {
        category: "Prospect",
        features: [
          { text: "Enrichissement fiche prospect", icon: "cancel" },
          { text: "Export des données", icon: "cancel" },
          { text: "Prospect", icon: "cancel" },
        ],
      },
      {
        category: "Add-ons",
        features: [
          { text: "Carte NFC 49,90€", icon: "whiteCheck" },
          { text: "GloWave Profile supplémentaire\n\n\n", icon: "cancel" },
        ],
      },
      {
        category: "Management",
        features: [
          { text: "1 Utilisateur", icon: "whiteCheck" },
          { text: "Gestion d’équipe", icon: "cancel" },
          { text: "Gestion de rôles", icon: "cancel" },
        ],
      },
      {
        category: "Statistiques",
        features: [
          { text: "Audience", icon: "cancel" },
          { text: "Économie d’eau", icon: "cancel" },
          { text: "Notification Push", icon: "cancel" },
          { text: "Échange de coordonnées", icon: "cancel" },
          { text: "Widget", icon: "cancel" },
        ],
      },
      // {
      //   category: "Parrainage",
      //   features: [{ text: "Cagnotte parrainage", icon: "check" }],
      // },
    ],
  },
  {
    name: "Basic",
    items: [
      {
        category: "GloWave Profile",
        features: [
          { text: "2 GloWave Profiles", icon: "check" },
          { text: "Application PWA", icon: "check" },
          { text: "Widget et lien illimité", icon: "check" },
          { text: "Personnalisation", icon: "check" },
          { text: "Ajout de répertoire", icon: "check" },
          { text: "Partage illimité", icon: "check" },
          { text: "Échange de coordonnées", icon: "check" },
          { text: "Personnalisation icône application", icon: "check" },
          { text: "Création de modèle", icon: "cancel" },
        ],
      },
      {
        category: "GloWave Profile - Notification Push",
        features: [
          { text: "Historique", icon: "check" },
          { text: "Envoi groupé", icon: "check" },
          {
            text: "1 Notification Push / GloWave Profile / mois",
            icon: "whiteCheck",
          },
          { text: "Création de modèle", icon: "cancel" },
          { text: "Programmer l'envoi d'une notification", icon: "cancel" },
        ],
      },
      {
        category: "Prospect",
        features: [
          { text: "Enrichissement fiche prospect", icon: "check" },
          { text: "Export des données", icon: "check" },
          { text: "50 Prospects", icon: "whiteCheck" },
        ],
      },
      {
        category: "Add-ons",
        features: [
          { text: "Carte NFC 39,90€", icon: "whiteCheck" },
          { text: "GloWave Profile supplémentaire\n\n\n", icon: "cancel" },
        ],
      },
      {
        category: "Management",
        features: [
          { text: "1 Utilisateur", icon: "whiteCheck" },
          { text: "Gestion d’équipe", icon: "cancel" },
          { text: "Gestion de rôles", icon: "cancel" },
        ],
      },
      {
        category: "Statistiques",
        features: [
          { text: "Audience", icon: "check" },
          { text: "Économie d’eau", icon: "check" },
          { text: "Notification Push", icon: "check" },
          { text: "Échange de coordonnées", icon: "check" },
          { text: "Widget", icon: "cancel" },
        ],
      },
      // {
      //   category: "Parrainage",
      //   features: [{ text: "Cagnotte parrainage", icon: "check" }],
      // },
    ],
  },
  {
    name: "Premium",
    items: [
      {
        category: "GloWave Profile",
        features: [
          { text: "3 GloWave Profiles", icon: "check" },
          { text: "Application PWA", icon: "check" },
          { text: "Widget et lien illimité", icon: "check" },
          { text: "Personnalisation", icon: "check" },
          { text: "Ajout de répertoire", icon: "check" },
          { text: "Partage illimité", icon: "check" },
          { text: "Échange de coordonnées", icon: "check" },
          { text: "Personnalisation icône application", icon: "check" },
          { text: "Modèle illimité", icon: "check" },
        ],
      },
      {
        category: "GloWave Profile - Notification Push",
        features: [
          { text: "Historique", icon: "check" },
          { text: "Envoi groupé", icon: "check" },
          { text: "Notification Push illimitée", icon: "check" },
          { text: "Création de modèle", icon: "check" },
          { text: "Programmer l'envoi d'une notification", icon: "check" },
        ],
      },
      {
        category: "Prospect",
        features: [
          { text: "Enrichissement fiche prospect", icon: "check" },
          { text: "Export des données", icon: "check" },
          { text: "Prospect illimité", icon: "check" },
        ],
      },
      {
        category: "Add-ons",
        features: [
          { text: "Carte NFC 29,90€", icon: "check" },
          {
            text: "GloWave Profile supplémentaire\n+5€ / mois (mensuel)\n+4€ / mois (annuel)",
            icon: "check",
          },
        ],
      },
      {
        category: "Management",
        features: [
          { text: "Utilisateur illimité", icon: "check" },
          { text: "Gestion d’équipe", icon: "check" },
          { text: "Gestion de rôles", icon: "check" },
        ],
      },
      {
        category: "Statistiques",
        features: [
          { text: "Audience", icon: "check" },
          { text: "Économie d’eau", icon: "check" },
          { text: "Notification Push", icon: "check" },
          { text: "Échange de coordonnées", icon: "check" },
          { text: "Widget", icon: "check" },
        ],
      },
      // {
      //   category: "Parrainage",
      //   features: [{ text: "Cagnotte parrainage", icon: "check" }],
      // },
    ],
  },
];

export const FEATURES_FREE = [
  "1 GloWave Profile",
  "Application PWA",
  "Widget et lien illimité",
  "Personnalisation",
  "Ajout de répertoire",
  "Partage illimité",
];

export const FEATURES_BASIC = [
  "Toutes les fonctionnalités de Free",
  "2 GloWave Profiles",
  "1 Notification Push / GloWave Profile / mois",
  "Échange de coordonnées",
  "Personnalisation de l'icône de l'application",
  "50 prospects",
  "Enrichissement fiche prospect",
  "Statistiques",
];

const FEATURES_PREMIUM_BASE = [
  "Toutes les fonctionnalités de Pro",
  "3 GloWave Profiles",
  "Notification illimitée",
  "Prospect illimité",
  "Création de modèles illimitée",
  "Programmer l'envoi de la notification",
  "Utilisateur illimité",
  "Gestion des rôles",
];

const EXTRA_PROFILE_MONTHLY = "GloWave Profile supplémentaire +5€ / mois";
const EXTRA_PROFILE_YEARLY = "GloWave Profile supplémentaire +4€ / mois";

export type BillingTabType = "Monthly" | "Annually";

export function getFeaturesPremium(billingType: BillingTabType): string[] {
  const extraProfile =
    billingType === "Monthly" ? EXTRA_PROFILE_MONTHLY : EXTRA_PROFILE_YEARLY;
  return [...FEATURES_PREMIUM_BASE, extraProfile];
}

export const FEATURES_PREMIUM = getFeaturesPremium("Annually");

export const freeData: PackageColumn | undefined = packagesData.find(
  (p) => p.name === "Free",
);

export const basicData: PackageColumn | undefined = packagesData.find(
  (p) => p.name === "Basic",
);

export const premiumData: PackageColumn | undefined = packagesData.find(
  (p) => p.name === "Premium",
);
