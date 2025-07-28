import GloWaveItem from "./items-glowave";

interface ListGlowaveProps {
  type: "online" | "offline";
}

const ListGlowave = ({ type }: ListGlowaveProps) => {
  const onlineUsers = [
    {
      name: "Stéphane Miralles",
      id: "GW-846964268-G",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      views: 5210,
      subscribers: 689,
      isOnline: true,
    },
    {
      name: "Alexandre Moinereau",
      id: "GW-846964268-G",
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      views: 564,
      subscribers: 45,
      isOnline: true,
    },
    {
      name: "Nos Formations",
      id: "GW-846964268-G",
      avatar: "/src/assets/Logo.svg",
      views: 957,
      subscribers: 365,
      isOnline: true,
    },
    {
      name: "SARL ANFCI",
      id: "GW-846964268-G",
      avatar: "/src/assets/Logo.svg",
      views: 12569,
      subscribers: 1562,
      isOnline: true,
    },
  ];

  const offlineUsers = [
    {
      name: "Aurélien Lafont",
      id: "GW-846964268-G",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      views: 245,
      subscribers: 30,
      isOffline: true,
    },
    {
      name: "Laura Combe",
      id: "GW-846964268-G",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      views: 0,
      subscribers: 0,
      isOffline: true,
    },
    {
      name: "Alexis Boutonnet",
      id: "GW-846964268-G",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg",
      views: 0,
      subscribers: 0,
      isOffline: true,
    },
  ];

  const users = type === "online" ? onlineUsers : offlineUsers;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-1 md:px-0 lg:grid-cols-2">
      {users.map((user) => (
        <GloWaveItem key={user.name} {...user} />
      ))}
    </div>
  );
};

export default ListGlowave;
