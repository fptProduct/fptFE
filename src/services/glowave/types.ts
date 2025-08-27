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
