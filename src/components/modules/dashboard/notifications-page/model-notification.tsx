import type { Card } from ".";
import CardItem from "./card-item";

const modelCards: Card[] = [
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-NM",
    quantity: 2,
    subscribers: 11459,
  },
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-NM",
    quantity: 2,
    subscribers: 11459,
  },
];

interface ModelNotificationProps {
  activeTab?: string;
}
const ModelNotification = ({ activeTab }: ModelNotificationProps) => {
  return (
    <div className="space-y-[18px] pb-12 md:pb-0">
      {modelCards.map((card, index) => (
        <CardItem key={index} card={card} type="model" tab={activeTab} />
      ))}
    </div>
  );
};

export default ModelNotification;
