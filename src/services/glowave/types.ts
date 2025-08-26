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

// Types detail glowave API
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
