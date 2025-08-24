// get list icon
export interface IconItem {
  _id: string;
  name: string;
  image: string;
  slug: string;
  position: number;
  type: "PHONE_NUMBER" | "EMAIL" | "LINK" | "FILE";
  isDefault: boolean;
}

export interface IconResponse {
  status: number;
  code: number;
  message: string;
  payload: IconItem[];
}

// create glowave
export interface GlowaveSocialNetwork {
  icon: string;
  value: string;
  isPublished: boolean;
}

export interface GlowaveWidget {
  icon: string;
  name: string;
  value: string;
  position: number;
  isPublished: boolean;
}

export interface GlowaveContact {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  isPublished: boolean;
}

export interface GlowaveConfig {
  themeColor: string;
  widgetColor: string;
  logoColor: string;
  logo: string;
  name: string;
  isLocked?: boolean;
}

export interface CreateGlowaveRequest {
  name: string;
  bio: string;
  avatar: string;
  glowavesTemplate?: string;
  socialNetworks?: GlowaveSocialNetwork[];
  widgets?: GlowaveWidget[];
  contact?: GlowaveContact;
  config: GlowaveConfig;
  isPublished: boolean;
}

export interface CreateGlowaveResponse {
  status: number;
  code: number;
  message: string;
  payload: {
    user: string;
    team: string;
    slug: string;
    avatar: string;
    name: string;
    bio: string;
    socialNetworks: GlowaveSocialNetwork[];
    widgets: GlowaveWidget[];
    contact: {
      isPublished: boolean;
    };
    config: GlowaveConfig;
    totalViews: number;
    isPublished: boolean;
    _id: string;
    createdAt: string;
  };
}
