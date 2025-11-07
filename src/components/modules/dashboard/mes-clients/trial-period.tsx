import UserExpiryInformationCard from "./user-expiry-information-card";
import WalletCardMesClient from "./wallet-card-mes-client";

const IN_PROGRESS = [
  {
    avatar: "/assets/avatar.png",
    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 14 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 10 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 7 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expires in 3 days",
    statusColor: "orange",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expired 1 day ago",
    statusColor: "red",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expired 8 days ago",
    statusColor: "red",
  },
  {
    avatar: "/assets/avatar.png",

    name: "Kevin Estre",
    expirationDate: "24/06/2025",
    gwc: "GWC-846964968",
    status: "Expired 30 days ago",
    statusColor: "red",
  },
];

const TrialPeriod = () => {
  return (
    <>
      {/* Wallet Card Mes Client */}
      <WalletCardMesClient />
      {/* User Expiry Information Cards */}
      <div className="mb-16 space-y-3">
        {IN_PROGRESS.map((item, index) => (
          <UserExpiryInformationCard
            key={index}
            avatar={item.avatar}
            name={item.name}
            birthday={item.expirationDate}
            code={item.gwc}
            expire={item.status}
            statusColor={item.statusColor as "orange" | "red"}
          />
        ))}
      </div>
    </>
  );
};

export default TrialPeriod;
