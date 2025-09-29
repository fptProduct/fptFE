type IconType = "check" | "whiteCheck" | "cancel";

type Feature = { text: string; icon: IconType };
type Category = { category: string; features: Feature[] };
type PackageColumn = { name: string; items: Category[] };

export const packagesData: PackageColumn[] = [
  {
    name: "Free",
    items: [
      {
        category: "GloWave",
        features: [
          { text: "Personnalisation de l'application", icon: "check" },
          { text: "GloWave non publiées illimitées", icon: "check" },
          { text: "Application PWA", icon: "check" },
          { text: "Ajout de répertoire", icon: "check" },
          { text: "Échange de coordonnées", icon: "check" },
          { text: "Partage illimité", icon: "check" },
          { text: "1 GloWave publiée", icon: "check" },
          { text: "2 liens dans la Bio", icon: "check" },
          { text: "3 widgets", icon: "check" },
          { text: "Personnalisation icône application", icon: "cancel" },
          { text: "Création de modèle", icon: "cancel" },
        ],
      },
      {
        category: "Notification",
        features: [
          { text: "Historique", icon: "check" },
          { text: "Création de modèle(s)", icon: "check" },
          { text: "Envoi groupé", icon: "check" },
          { text: "Envoi de notifications push", icon: "check" },
          { text: "Programmer l'envoi d'une notification", icon: "check" },
        ],
      },
      {
        category: "Prospect",
        features: [
          { text: "Enrichissement fiche prospects", icon: "check" },
          { text: "50 prospects", icon: "check" },
          { text: "Export des données", icon: "cancel" },
        ],
      },
      {
        category: "Shop",
        features: [{ text: "Carte NFC 49,90€", icon: "check" }],
      },
      {
        category: "Management",
        features: [
          { text: "1 utilisateurs", icon: "check" },
          { text: "Gestion d’équipe", icon: "cancel" },
          { text: "Gestion de rôles", icon: "cancel" },
        ],
      },
      {
        category: "Statistiques",
        features: [
          { text: "Audience", icon: "check" },
          { text: "Économie d’eau", icon: "check" },
          { text: "Notification Push", icon: "cancel" },
          { text: "Échange de coordonnées", icon: "cancel" },
          { text: "Parrainage", icon: "cancel" },
          { text: "Widget", icon: "cancel" },
        ],
      },
      {
        category: "Parrainage",
        features: [{ text: "Cagnotte parrainage", icon: "check" }],
      },
    ],
  },
  {
    name: "Basic",
    items: [
      {
        category: "GloWave",
        features: [
          { text: "Personnalisation de l'application", icon: "check" },
          { text: "GloWave non publiées illimitées", icon: "check" },
          { text: "Application PWA", icon: "check" },
          { text: "Ajout de répertoire", icon: "check" },
          { text: "Échange de coordonnées", icon: "check" },
          { text: "Partage illimité", icon: "check" },
          { text: "GloWave publiées illimitées", icon: "check" },
          { text: "5 liens dans la Bio", icon: "check" },
          { text: "5 widgets", icon: "check" },
          { text: "Personnalisation icône application", icon: "check" },
          { text: "1 modèle", icon: "check" },
        ],
      },
      {
        category: "Notification",
        features: [
          { text: "Historique", icon: "check" },
          { text: "Création de modèle(s)", icon: "check" },
          { text: "Envoi groupé", icon: "check" },
          { text: "1 notification push / GloWave / mois", icon: "check" },
          { text: "Programmer l'envoi d'une notification", icon: "cancel" },
        ],
      },
      {
        category: "Prospect",
        features: [
          { text: "Enrichissement fiche prospects", icon: "check" },
          { text: "Prospects illimités", icon: "check" },
          { text: "Export des données", icon: "check" },
        ],
      },
      {
        category: "Shop",
        features: [{ text: "Carte NFC 39,90€", icon: "check" }],
      },
      {
        category: "Management",
        features: [
          { text: "Utilisateurs illimités", icon: "check" },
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
          { text: "Parrainage", icon: "check" },
          { text: "Widget", icon: "cancel" },
        ],
      },
      {
        category: "Parrainage",
        features: [{ text: "Cagnotte parrainage", icon: "check" }],
      },
    ],
  },
  {
    name: "Premium",
    items: [
      {
        category: "GloWave",
        features: [
          { text: "Personnalisation de l'application", icon: "check" },
          { text: "GloWave non publiées illimitées", icon: "check" },
          { text: "Application PWA", icon: "check" },
          { text: "Ajout de répertoire", icon: "check" },
          { text: "Échange de coordonnées", icon: "check" },
          { text: "Partage illimité", icon: "check" },
          { text: "GloWave publiées illimitées", icon: "check" },
          { text: "Liens dans la Bio illimités", icon: "check" },
          { text: "Widgets illimités", icon: "check" },
          { text: "Personnalisation icône application", icon: "check" },
          { text: "Modèles illimités", icon: "check" },
        ],
      },
      {
        category: "Notification",
        features: [
          { text: "Historique", icon: "check" },
          { text: "Création de modèle(s)", icon: "check" },
          { text: "Envoi groupé", icon: "check" },
          { text: "Envoi de notifications push illimités", icon: "check" },
          { text: "Programmer l'envoi d'une notification", icon: "check" },
        ],
      },
      {
        category: "Prospect",
        features: [
          { text: "Enrichissement fiche prospects", icon: "check" },
          { text: "Prospects illimités", icon: "check" },
          { text: "Export des données", icon: "check" },
        ],
      },
      {
        category: "Shop",
        features: [{ text: "Carte NFC 29,90€", icon: "check" }],
      },
      {
        category: "Management",
        features: [
          { text: "Utilisateurs illimités", icon: "check" },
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
          { text: "Parrainage", icon: "check" },
          { text: "Widget", icon: "check" },
        ],
      },
      {
        category: "Parrainage",
        features: [{ text: "Cagnotte parrainage", icon: "check" }],
      },
    ],
  },
];

export const FEATURES_FREE = [
  "1 GloWave publiée",
  "Application PWA",
  "1 utilisateur",
  "Personnalisation de l'application",
  "2 liens en bio + 3 widgets",
  "50 prospects",
  "Cagnotte parrainage",
];

export const FEATURES_BASIC = [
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

export const FEATURES_PREMIUM = [
  "Toutes les fonctionnalitées de Basic +",
  "Lien en bio illimités",
  "Widgets illimités",
  "Création de modèle illimités",
  "Notification illimités",
  "Programmé l'envoi de la notification",
];

export const freeData: PackageColumn | undefined = packagesData.find(
  (p) => p.name === "Free",
);

export const basicData: PackageColumn | undefined = packagesData.find(
  (p) => p.name === "Basic",
);

export const premiumData: PackageColumn | undefined = packagesData.find(
  (p) => p.name === "Premium",
);
