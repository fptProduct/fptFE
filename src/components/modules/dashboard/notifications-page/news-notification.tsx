// import { USER_ROLES } from "@/utils/get-role";

import type { Card } from ".";
// import CardItem from "./card-item";
import SectionCard from "./section-card";

const scheduledCards: Card[] = [
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 1459,
    date: "Programmé le 22/04/2025 13h30",
  },
];

const draftCards: Card[] = [
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 1459,
  },
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 1459,
  },
];

const sentCards: Card[] = [
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 11459,
    shipments: 11459,
    clicks: 8458,
    date: "Programmé le 22/04/2025 13h30",
  },
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 11459,
    shipments: 11459,
    clicks: 8458,
    date: "Programmé le 22/04/2025 13h30",
  },
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 11459,
    shipments: 11459,
    clicks: 8458,
    date: "Programmé le 22/04/2025 13h30",
  },
];

interface NewsNotificationProps {
  activeTab?: string;
}

const NewsNotification = ({ activeTab }: NewsNotificationProps) => {
  return (
    <div>
      <SectionCard title="Programmée" className="mt-[30px]">
        {scheduledCards.map((card, index) => (
          <div key={index}>
            {card.title} {activeTab}
          </div>
          // <CardItem
          //   key={index}
          //   card={card}
          //   type="scheduled"
          //   tab={activeTab}
          //   role={USER_ROLES.SUPER_ADMIN}
          // />
        ))}
      </SectionCard>

      <SectionCard title="Brouillon" className="mt-[30px]">
        {draftCards.map((card, index) => (
          <div key={index}>
            {card.title} {activeTab}
          </div>
          // <CardItem
          //   key={index}
          //   card={card}
          //   type="draft"
          //   tab={activeTab}
          //   role={USER_ROLES.SUPER_ADMIN}
          // />
        ))}
      </SectionCard>

      <SectionCard title="Historique" className="mt-[30px]">
        {sentCards.map((card, index) => (
          <div key={index}>
            {card.title} {activeTab}
          </div>
          // <CardItem
          //   key={index}
          //   card={card}
          //   type="sent"
          //   role={USER_ROLES.SUPER_ADMIN}
          // />
        ))}
      </SectionCard>
    </div>
  );
};

export default NewsNotification;
