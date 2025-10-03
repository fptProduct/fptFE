export interface SocialMediaMapping {
  name: string;
  baseUrl: string;
  placeholder: string;
  allowDeleteBaseUrl?: boolean;
}

export const SOCIAL_MEDIA_MAPPING: SocialMediaMapping[] = [
  {
    name: "Airbnb",
    baseUrl: "https://www.airbnb.com/users/show/",
    placeholder: "https://www.airbnb.com/users/show/123456",
  },
  {
    name: "App Store",
    baseUrl: "",
    placeholder: "https://apps.apple.com/app/id123456789",
  },
  {
    name: "Avis Google",
    baseUrl: "",
    placeholder: "https://www.google.com/search?q=business+reviews",
  },
  {
    name: "Bien",
    baseUrl: "https://www.bienici.com/",
    placeholder: "https://www.bien.com/your-page",
  },
  {
    name: "Booking",
    baseUrl: "https://www.booking.com/",
    placeholder: "https://www.booking.com/hotel/fr/your-hotel.html",
  },
  {
    name: "Calendly",
    baseUrl: "https://calendly.com/",
    placeholder: "https://calendly.com/username",
  },
  {
    name: "Deliveroo",
    baseUrl: "https://deliveroo.com/",
    placeholder: "https://deliveroo.com/restaurants/your-restaurant",
  },
  {
    name: "Discord",
    baseUrl: "https://discord.gg/",
    placeholder: "https://discord.gg/username",
  },
  {
    name: "Doctolib",
    baseUrl: "",
    placeholder: "https://www.doctolib.fr/doctor/username",
  },
  {
    name: "Dropbox",
    baseUrl: "https://www.dropbox.com/",
    placeholder: "https://www.dropbox.com/s/yourfile",
  },
  {
    name: "Facebook",
    baseUrl: "https://www.facebook.com/",
    placeholder: "https://www.facebook.com/username",
  },
  {
    name: "Google Agenda",
    baseUrl: "",
    placeholder: "https://calendar.google.com/calendar/u/0/r",
  },
  {
    name: "Google Drive",
    baseUrl: "https://drive.google.com/",
    placeholder: "https://drive.google.com/file/d/yourfileid",
  },
  {
    name: "Google Maps",
    baseUrl: "",
    placeholder: "https://maps.google.com/?q=location",
  },
  {
    name: "Google Play",
    baseUrl: "",
    placeholder: "https://play.google.com/store/apps/details?id=com.example",
  },
  {
    name: "Instagram",
    baseUrl: "https://www.instagram.com/",
    placeholder: "https://www.instagram.com/username",
  },
  {
    name: "Just Eat",
    baseUrl: "",
    placeholder: "https://www.just-eat.com/restaurant/your-restaurant",
  },
  {
    name: "LinkedIn",
    baseUrl: "https://www.linkedin.com/in/",
    placeholder: "https://www.linkedin.com/in/username",
  },
  {
    name: "Mail",
    baseUrl: "",
    placeholder: "example@gmail.com",
  },
  {
    name: "PDF",
    baseUrl: "",
    placeholder: "https://example.com/file.pdf",
  },
  {
    name: "Pinterest",
    baseUrl: "https://www.pinterest.com/",
    placeholder: "https://www.pinterest.com/username",
  },
  {
    name: "Planity",
    baseUrl: "https://www.planity.com/",
    placeholder: "https://www.planity.com/your-page",
  },
  {
    name: "Se Loger",
    baseUrl: "https://www.seloger.com/",
    placeholder: "https://www.seloger.com/annonces/your-property",
  },
  {
    name: "SimplyBook",
    baseUrl: "",
    placeholder: "https://simplybook.me/v2/#/book/your-service",
  },
  {
    name: "Slack",
    baseUrl: "",
    placeholder: "https://join.slack.com/t/workspace/signup",
  },
  {
    name: "Snapchat",
    baseUrl: "https://www.snapchat.com/",
    placeholder: "https://www.snapchat.com/add/username",
  },
  {
    name: "Teams",
    baseUrl: "",
    placeholder: "https://teams.microsoft.com/l/team/your-team-id",
  },
  {
    name: "Telephone",
    baseUrl: "+33",
    placeholder: "+33912345678",
    allowDeleteBaseUrl: true,
  },
  {
    name: "The Fork",
    baseUrl: "https://www.thefork.com/restaurant/",
    placeholder: "https://www.thefork.com/restaurant/your-restaurant",
  },
  {
    name: "Threads",
    baseUrl: "https://www.threads.com/@",
    placeholder: "https://www.threads.net/@username",
  },
  {
    name: "TikTok",
    baseUrl: "https://www.tiktok.com/@",
    placeholder: "https://www.tiktok.com/@username",
  },
  {
    name: "Trust Pilot",
    baseUrl: "https://www.trustpilot.com/review/",
    placeholder: "https://www.trustpilot.com/review/example.com",
  },
  {
    name: "Uber Eats",
    baseUrl: "https://www.ubereats.com/",
    placeholder: "https://www.ubereats.com/store/your-restaurant",
  },
  {
    name: "WhatsApp",
    baseUrl: "33",
    placeholder: "+33912345678",
    allowDeleteBaseUrl: true,
  },
  {
    name: "X",
    baseUrl: "https://twitter.com/",
    placeholder: "https://twitter.com/username",
  },
  {
    name: "YouTube",
    baseUrl: "",
    placeholder: "https://www.youtube.com/@username",
  },
];

export const getSocialMediaMapping = (
  name: string,
): SocialMediaMapping | undefined => {
  return SOCIAL_MEDIA_MAPPING.find((item) => item.name === name);
};

export const getBaseUrl = (name: string): string => {
  const mapping = getSocialMediaMapping(name);
  return mapping?.baseUrl || "";
};

export const getPlaceholder = (name: string): string => {
  const mapping = getSocialMediaMapping(name);
  return mapping?.placeholder || "https://example.com/username";
};
