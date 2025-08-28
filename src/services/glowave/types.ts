import { IUser } from "../user/types";

export type SocialNetworks = {
  icon: string;
  value: string;
};

export type Widgets = {
  icon: string;
  name: string;
  value: string;
  position: number;
  isPublished: boolean;
};

export type Contact = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  isPublished: boolean;
};

export type Config = {
  themeColor: string;
  widgetColor: string;
  logoColor: string;
  logo: string;
  name: string;
};

export type CreateGlowaveRequest = {
  name: string;
  bio: string;
  avatar?: string;
  socialNetworks: SocialNetworks[];
  widgets?: Widgets[];
  contact?: Contact;
  config?: Config;
  isPublished?: boolean;
};

export type PayLoad = {
  user: string;
  team: string;
  slug: string;
  avatar: string;
  name: string;
  bio: string;
  socialNetworks: SocialNetworks[];
  widgets: Widgets[];
  totalViews: number;
  isPublished: boolean;
  _id: string;
  totalGlowaves: number;
  usedGlowaves: number;
};

export type CreateGlowaveResponse = {
  status: boolean;
  message: string;
  payload: PayLoad;
};

export type Members = {
  _id: string;
  user: IUser;
};
export type Glowave = {
  _id: string;
  team: string;
  avatar: string;
  name: string;
  totalViews: number;
  isPublished: boolean;
  followersCount: number;
  members: Members[];
};
export type PayloadGetGlowave = {
  data: Glowave[];
  total: number;
};

export type GetGlowaveRequest = {
  limit: number;
  page: number;
  isPublished: boolean;
};
export type GetGlowaveResponse = {
  status: boolean;
  message: string;
  payload: PayloadGetGlowave;
};

// Types detail glowave
export type SocialNetworkIcon = {
  _id: string;
  name: string;
  image: string;
  slug: string;
  type: string;
};

export type SocialNetworkDetail = {
  icon: SocialNetworkIcon;
  value: string;
  isPublished: boolean;
  _id: string;
};

export type WidgetDetail = {
  icon: SocialNetworkIcon;
  name: string;
  value: string;
  position: number;
  isPublished: boolean;
  _id: string;
};

// type create glowave template
export type Value = {
  value: string;
  isLocked: boolean;
};

export type SocialNetworksValue = {
  icon: string;
  value: string;
  isPublished: boolean;
};

export type WidgetsValue = {
  icon: string;
  name: string;
  value: string;
  position: number;
  isPublished: boolean;
};
export type ContactValue = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  isPublished: boolean;
};

export type ConfigValue = {
  themeColor: Value;
  widgetColor: Value;
  logoColor: Value;
  logo: Value;
  name: Value;
};
export type CreateGlowaveTemplateRequest = {
  templateName: string;
  avatar: {
    value?: string;
    isLocked: boolean;
  };
  name: Value;
  bio: Value;
  socialNetworks: {
    value: SocialNetworksValue[];
    isLocked: boolean;
  };
  widgets: {
    value: WidgetsValue[];
    isLocked: boolean;
  };
  contact?: {
    value: ContactValue;
    isLocked: boolean;
  };
  config: {
    value: ConfigValue;
  };
  isPublished: boolean;
};

export type PayloadCreateGlowaveTemplate = {
  _id: string;
  team: string;
  user: string;
  templateName: string;
  slug: string;
  avatar: Value;
  name: Value;
  bio: Value;
  socialNetworks: {
    value: SocialNetworksValue[];
    isLocked: boolean;
  };
  widgets: {
    value: WidgetsValue[];
    isLocked: boolean;
  };
  contact: {
    value: ContactValue;
    isLocked: boolean;
  };
  config: {
    value: ConfigValue;
    isLocked: boolean;
  };
  isPublished: boolean;
};
export type CreateGlowaveTemplateResponse = {
  status: boolean;
  message: string;
  payload: PayloadCreateGlowaveTemplate;
};

export type ConfigDetail = {
  themeColor: string;
  widgetColor: string;
  logoColor: string;
  logo: string;
  isLocked: boolean;
  name: string;
  _id: string;
};

export type GlowaveDetailPayload = {
  _id: string;
  user: string;
  team: string;
  slug: string;
  avatar: string;
  name: string;
  bio: string;
  socialNetworks: SocialNetworkDetail[];
  widgets: WidgetDetail[];
  config: ConfigDetail;
  contact: Contact;
  totalViews: number;
  isPublished: boolean;
  currentUserRole: string;
};

export type GetDetailGlowaveResponse = {
  status: number;
  code: number;
  message: string;
  payload: GlowaveDetailPayload;
};

// Update glowave types
export type UpdateGlowaveRequest = CreateGlowaveRequest;
export type UpdateGlowaveResponse = GetDetailGlowaveResponse;

export type GlowaveTemplate = {
  _id: string;
  templateName: string;
  glowavesCount: number;
};
export type PayloadGetGlowaveTemplate = {
  data: GlowaveTemplate[];
  total: number;
};
export type GetGlowaveTemplateResponse = {
  status: boolean;
  message: string;
  payload: PayloadGetGlowaveTemplate;
};

// Delete glowave
export type DeleteGlowaveRequest = {
  glowaveIds: string[];
};
export type DeleteGlowaveResponse = {
  status: boolean;
  message: string;
};
