export interface UserData {
  name: string;
  id: string;
  avatar: string;
  bio?: string;
  views: number;
  subscribers: number;
  isOnline?: boolean;
  isOffline?: boolean;
  design?: {
    backgroundColor: string;
    widgetBackgroundColor: string;
    iconColor: string;
    appIcon: string;
  };
  contact?: {
    enabled: boolean;
    lastName: string;
    firstName: string;
    phone: string;
    email: string;
  };
  utilisateurs: Array<{ name: string; avatar: string; email?: string }>;
}

export const onlineUsers: UserData[] = [
  {
    name: "Stéphane Miralles",
    id: "GW-846964268-G",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    bio: "Votre contact dédié pour vous guider dans vos projets web et e-commerce.",
    views: 5210,
    subscribers: 689,
    isOnline: true,
    design: {
      backgroundColor: "#0f0915",
      widgetBackgroundColor: "#479d9d",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    contact: {
      enabled: false,
      lastName: "",
      firstName: "",
      phone: "",
      email: "",
    },
    utilisateurs: [
      {
        name: "Sophie Martin",
        email: "s.miralles@anfci.fr",
        avatar: "",
      },
      {
        name: "Antoine Dubois",
        email: "s.miralles@anfci.fr",
        avatar: "",
      },
      {
        name: "Alice Bernard",
        email: "s.miralles@anfci.fr",
        avatar: "",
      },
      {
        name: "Marc Leroy",
        email: "s.miralles@anfci.fr",
        avatar: "",
      },
    ],
  },
  {
    name: "Stéphane Miralles",
    id: "GW-846964267-G",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    bio: "Expert en développement web et solutions e-commerce sur mesure.",
    views: 5210,
    subscribers: 689,
    isOnline: true,
    design: {
      backgroundColor: "#ffffff",
      widgetBackgroundColor: "#479d9d",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Miralles",
      firstName: "Stéphane",
      phone: "0612345678",
      email: "stephane.miralles@example.com",
    },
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
    bio: "Découvrez nos formations professionnelles en développement web et digital.",
    views: 957,
    subscribers: 365,
    isOnline: true,
    design: {
      backgroundColor: "#0f0915",
      widgetBackgroundColor: "#4ECDC4",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Formations",
      firstName: "Nos",
      phone: "0123456789",
      email: "formations@example.com",
    },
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
    bio: "Consultant en transformation digitale et optimisation des processus.",
    views: 5210,
    subscribers: 689,
    isOnline: true,
    design: {
      backgroundColor: "#ffffff",
      widgetBackgroundColor: "#96CEB4",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Miralles",
      firstName: "Stéphane",
      phone: "0698765432",
      email: "consultant@example.com",
    },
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
    bio: "Votre contact dédié pour vous guider dans vos projets web et e-commerce.",
    views: 5210,
    subscribers: 689,
    isOnline: true,
    design: {
      backgroundColor: "#0f0915",
      widgetBackgroundColor: "#479d9d",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Miralles",
      firstName: "Stéphane",
      phone: "0646402881",
      email: "Miralles@gmailcom",
    },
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
    bio: "Votre contact dédié pour vous guider dans vos projets web et e-commerce.",
    views: 5210,
    subscribers: 689,
    isOnline: true,
    design: {
      backgroundColor: "#0f0915",
      widgetBackgroundColor: "#479d9d",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Miralles",
      firstName: "Stéphane",
      phone: "0646402881",
      email: "Miralles@gmailcom",
    },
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

export const offlineUsers: UserData[] = [
  {
    name: "Aurélien Lafont",
    id: "GW-846964268-G",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    bio: "Votre contact dédié pour vous guider dans vos projets web et e-commerce.",
    views: 245,
    subscribers: 30,
    isOffline: true,
    design: {
      backgroundColor: "#0f0915",
      widgetBackgroundColor: "#E74C3C",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/3.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Lafont",
      firstName: "Aurélien",
      phone: "0611223344",
      email: "aurelien.lafont@example.com",
    },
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
    bio: "Votre contact dédié pour vous guider dans vos projets web et e-commerce.",
    views: 0,
    subscribers: 0,
    isOffline: true,
    design: {
      backgroundColor: "#ffffff",
      widgetBackgroundColor: "#27AE60",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Combe",
      firstName: "Laura",
      phone: "0655667788",
      email: "laura.combe@example.com",
    },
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
    id: "GW-846964270-G",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    bio: "Votre contact dédié pour vous guider dans vos projets web et e-commerce.",
    views: 0,
    subscribers: 0,
    isOffline: true,
    design: {
      backgroundColor: "",
      widgetBackgroundColor: "#E67E22",
      iconColor: "#ffffff",
      appIcon: "https://randomuser.me/api/portraits/men/4.jpg",
    },
    contact: {
      enabled: true,
      lastName: "Boutonnet",
      firstName: "Alexis",
      phone: "0699887766",
      email: "alexis.boutonnet@example.com",
    },
    utilisateurs: [
      {
        name: "Nathalie Perrin",
        avatar: "https://randomuser.me/api/portraits/women/16.jpg",
      },
    ],
  },
];

// Helper function to get user by ID
export const getUserById = (userId: string): UserData | undefined => {
  const allUsers = [...onlineUsers, ...offlineUsers];
  return allUsers.find((user) => user.id === userId);
};
