interface MarketingNotificationProps {
  activeTab?: string;
}

const MarketingNotification = ({ activeTab }: MarketingNotificationProps) => {
  return <div>{activeTab}</div>;
};

export default MarketingNotification;
