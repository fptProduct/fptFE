import type { SubscriptionLimitPopupPayload } from "./subscription-guard";

export const SUBSCRIPTION_LIMIT_POPUPS: Record<
  string,
  SubscriptionLimitPopupPayload
> = {
  isNotAllowedNotification: {
    children: (
      <div>
        <p>
          Cette fonctionnalité n'est pas disponible avec votre formule actuelle.
        </p>
        <p>
          Activez une offre supérieure et engagez votre réseau en temps réel.
        </p>
      </div>
    ),
  },

  isNotAllowedProspects: {
    children: (
      <div>
        <p>Ne laissez plus passer d'opportunités.</p>
        <p>
          Débloquez la récupération de prospects et exploitez pleinement le
          potentiel de votre GloWave.
        </p>
      </div>
    ),
  },

  isNotAllowedMembers: {
    children: (
      <div>
        <p>Cette fonctionnalité est réservée à l'offre Business.</p>
        <p>
          Évoluez vers Business et structurez vos équipes en toute simplicité.
        </p>
      </div>
    ),
  },

  isNotAllowedStatistics: {
    children: (
      <div>
        <p>
          Les statistiques sont disponibles à partir de la formule supérieure.
        </p>
        <p>Évoluez et suivez l'impact de vos GloWave en temps réel.</p>
      </div>
    ),
  },

  isNotAllowedCreateNotificationModel: {
    title: "Envie de réutiliser vos modèles de notifications ?",
    children: (
      <div>
        <p>Passez au niveau supérieur et simplifiez votre communication.</p>
      </div>
    ),
  },
};

export const SubscriptionLimitQueryParam = {
  isNotAllowedNotification: "isNotAllowedNotification",
  isNotAllowedProspects: "isNotAllowedProspects",
  isNotAllowedMembers: "isNotAllowedMembers",
  isNotAllowedStatistics: "isNotAllowedStatistics",
  isNotAllowedCreateNotificationModel: "isNotAllowedCreateNotificationModel",
} as const;
