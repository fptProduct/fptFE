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
      utilisateurs: [
        {
          name: "Sophie Martin",
          avatar: "",
        },
        {
          name: "Antoine Dubois",
          avatar: "",
        },
        {
          name: "Alice Bernard",
          avatar: "",
        },
        {
          name: "Marc Leroy",
          avatar: "",
        },
      ],
    },
    {
      name: "Stéphane Miralles",
      id: "GW-846964267-G",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      views: 5210,
      subscribers: 689,
      isOnline: true,
      utilisateurs: [
        {
          name: "Emma Rousseau",
          avatar: "https://randomuser.me/api/portraits/women/4.jpg",
        },
        {
          name: "Lucas Petit",
          avatar: "https://randomuser.me/api/portraits/men/4.jpg",
        },
        {
          name: "Camille Vincent",
          avatar: "https://randomuser.me/api/portraits/women/5.jpg",
        },
      ],
    },
    {
      name: "Nos Formations",
      id: "GW-846964266-G",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      views: 957,
      subscribers: 365,
      isOnline: true,
      utilisateurs: [
        {
          name: "Julie Moreau",
          avatar: "https://randomuser.me/api/portraits/women/6.jpg",
        },
        {
          name: "Thomas Girard",
          avatar: "https://randomuser.me/api/portraits/men/5.jpg",
        },
        {
          name: "Léa Fournier",
          avatar: "https://randomuser.me/api/portraits/women/7.jpg",
        },
        {
          name: "Nicolas Blanc",
          avatar: "https://randomuser.me/api/portraits/men/6.jpg",
        },
        {
          name: "Manon Gauthier",
          avatar: "https://randomuser.me/api/portraits/women/8.jpg",
        },
      ],
    },
    {
      name: "Stéphane Miralles",
      id: "GW-846964265-G",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      views: 5210,
      subscribers: 689,
      isOnline: true,
      utilisateurs: [
        {
          name: "Océane Chevalier",
          avatar: "https://randomuser.me/api/portraits/women/9.jpg",
        },
        {
          name: "Romain Fabre",
          avatar: "https://randomuser.me/api/portraits/men/7.jpg",
        },
      ],
    },
    {
      name: "Stéphane Miralles",
      id: "GW-846964264-G",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      views: 5210,
      subscribers: 689,
      isOnline: true,
      utilisateurs: [
        {
          name: "Chloé Laurent",
          avatar: "https://randomuser.me/api/portraits/women/10.jpg",
        },
        {
          name: "Maxime Roux",
          avatar: "https://randomuser.me/api/portraits/men/8.jpg",
        },
        {
          name: "Isabelle Mercier",
          avatar: "https://randomuser.me/api/portraits/women/11.jpg",
        },
        {
          name: "Julien Simon",
          avatar: "https://randomuser.me/api/portraits/men/9.jpg",
        },
      ],
    },
    {
      name: "Stéphane Miralles",
      id: "GW-846964263-G",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      views: 5210,
      subscribers: 689,
      isOnline: true,
      utilisateurs: [
        {
          name: "Sarah Dupont",
          avatar: "https://randomuser.me/api/portraits/women/12.jpg",
        },
        {
          name: "Alexandre Martin",
          avatar: "https://randomuser.me/api/portraits/men/10.jpg",
        },
        {
          name: "Laura Bonnet",
          avatar: "https://randomuser.me/api/portraits/women/13.jpg",
        },
      ],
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
      utilisateurs: [
        {
          name: "Marie Durand",
          avatar: "https://randomuser.me/api/portraits/women/14.jpg",
        },
        {
          name: "Pierre Lefevre",
          avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        },
      ],
    },
    {
      name: "Laura Combe",
      id: "GW-846964268-G",
      avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      views: 0,
      subscribers: 0,
      isOffline: true,
      utilisateurs: [
        {
          name: "Kevin Moreau",
          avatar: "https://randomuser.me/api/portraits/men/12.jpg",
        },
        {
          name: "Amélie Robert",
          avatar: "https://randomuser.me/api/portraits/women/15.jpg",
        },
        {
          name: "Florian Garnier",
          avatar: "https://randomuser.me/api/portraits/men/13.jpg",
        },
      ],
    },
    {
      name: "Alexis Boutonnet",
      id: "GW-846964268-G",
      avatar: "https://randomuser.me/api/portraits/men/4.jpg",
      views: 0,
      subscribers: 0,
      isOffline: true,
      utilisateurs: [
        {
          name: "Nathalie Perrin",
          avatar: "https://randomuser.me/api/portraits/women/16.jpg",
        },
      ],
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {type === "online" && (
          <>
            {onlineUsers.map((user, id) => (
              <GloWaveItem key={id} {...user} type={type} />
            ))}
          </>
        )}

        {type === "offline" && (
          <>
            {offlineUsers.map((user, id) => (
              <GloWaveItem key={id} {...user} type={type} />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ListGlowave;
