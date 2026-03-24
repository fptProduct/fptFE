import { IUser } from "../user/types";

export type Tier = "FREE" | "BASIC" | "PREMIUM";

export type SocialNetworks = {
  icon: string;
  value: string;
};

export type Widgets = {
  icon: string;
  totalViews: number;
  name: string;
  value: string;
  position: number;
  isPublished: boolean;
};

export type Contact = {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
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
  glowavesTemplate?: string;
  name: string;
  bio?: string;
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
  totalGlowave: number;
  usedGlowave: number;
  glowaveId: string;
  config: Config;
  totalFollowers: number;
};

export type CreateGlowaveResponse = {
  status: number;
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
  slug: string;
  avatar: string;
  name: string;
  totalViews: number;
  isPublished: boolean;
  totalFollowers: number;
  members: Members[];
  glowaveId: string;
};
export type PayloadGetGlowave = {
  data: Glowave[];
  total: number;
};

export type GetGlowaveRequest = {
  limit: number;
  page: number;
  isPublished: boolean;
  q: string;
};
export type GetGlowaveResponse = {
  status: number;
  message: string;
  payload: PayloadGetGlowave;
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

export type ConfigValue = {
  themeColor: Value;
  widgetColor: Value;
  logoColor: Value;
  logo: Value;
  name: Value;
};
export type CreateGlowaveTemplatesRequest = {
  templateName: string;
  avatar: {
    value?: string;
    isLocked: boolean;
  };
  name: Value;
  bio: {
    value?: string;
    isLocked: boolean;
  };
  socialNetworks: {
    value: SocialNetworksValue[];
    isLocked: boolean;
  };
  widgets: {
    value: WidgetsValue[];
    isLocked: boolean;
  };
  contact?: {
    value: Contact;
    isLocked: boolean;
  };
  config: {
    value: ConfigValue;
  };
  isPublished: boolean;
};

export type PayloadCreateGlowaveTemplates = {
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
    value: Contact;
    isLocked: boolean;
  };
  config: {
    value: ConfigValue;
    isLocked: boolean;
  };
  isPublished: boolean;
};
export type CreateGlowaveTemplatesResponse = {
  status: number;
  message: string;
  payload: PayloadCreateGlowaveTemplates;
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
  totalViews?: number;
  isLocked?: boolean;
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

export type GlowavesTemplateInfo = {
  _id: string;
  templateName: string;
  name: {
    value: string;
  };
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
  currentUserRole?: string;
  isFollowing?: boolean;
  glowavesTemplate: PayloadGlowaveTemplatesDetail;
  glowaveId: string;
  ownerTeamTier: Tier;
};

export type GetDetailGlowaveResponse = {
  status: number;
  code: number;
  message: string;
  payload: GlowaveDetailPayload;
};

// Update glowave types
export type UpdateGlowaveRequest = CreateGlowaveRequest;
export type UpdateGlowaveResponse = CreateGlowaveResponse;

// get glowave template
export type GlowaveTemplates = {
  _id: string;
  templateName: string;
  slug: string;
  glowavesCount: number;
  glowaveTemplateId: string;
};
export type PayloadGetGlowaveTemplates = {
  data: GlowaveTemplates[];
  total: number;
};
export type GetGlowaveTemplatesResponse = {
  status: number;
  message: string;
  payload: PayloadGetGlowaveTemplates;
};

// Delete glowave
export type DeleteGlowaveRequest = {
  glowaveIds: string[];
};

export type DeleteGlowaveTemplatesRequest = {
  glowaveTemplateIds: string[];
};

export type PayLoadDeleteGlowave = {
  deleted: string[];
  totalGlowaves: number;
  usedGlowaves: number;
};

export type DeleteGlowaveResponse = {
  status: number;
  message: string;
  payload: PayLoadDeleteGlowave;
};

// get glowave template detail
export type PayloadGlowaveTemplatesDetail = {
  _id: string;
  team: string;
  user: string;
  templateName: string;
  glowaveTemplateId: string;
  slug: string;
  avatar: Value;
  name: Value;
  bio: Value;
  socialNetworks: {
    value: SocialNetworkDetail[];
    isLocked: boolean;
  };
  widgets: {
    value: WidgetDetail[];
    isLocked: boolean;
  };
  contact: {
    value: Contact;
    isLocked: boolean;
  };
  config: {
    value: ConfigValue;
    isLocked: boolean;
  };
  isPublished: boolean;
};

export type GetGlowaveTemplatesDetail = {
  status: number;
  message: string;
  payload: PayloadGlowaveTemplatesDetail;
};

// update glowave template
export type UpdateGlowaveTemplatesRequest = CreateGlowaveTemplatesRequest;
export type UpdateGlowaveTemplatesResponse = CreateGlowaveTemplatesResponse;

// public glowave
export type PublicGlowaveResponse = GetDetailGlowaveResponse;

// duplicate glowave
export type DuplicateGlowaveRequest = DeleteGlowaveRequest;

export type DuplicateGlowaveTemplatesRequest = DeleteGlowaveTemplatesRequest;

export type PayLoadDuplicateGlowave = {
  duplicated: string[];
  totalGlowaves: number;
  usedGlowaves: number;
};

export type DuplicateGlowaveResponse = {
  status: number;
  message: string;
  payload: PayLoadDuplicateGlowave;
};

export type FollowGlowave = {
  glowaveId: string;
  isFollowing: boolean;
};
export type FollowGlowaveResponse = {
  status: number;
  message: string;
  payload: FollowGlowave;
};

export type InviteMemberGlowaveRequest = {
  memberIds: string[];
};

export type InviteMemberGlowaveResponse = {
  status: number;
  message: string;
  payload: Members[];
};

export type DeleteMemberFromGlowaveRequest = {
  memberId: string;
};

export type DeleteMemberFromGlowaveResponse = {
  status: number;
  message: string;
  payload: Members[];
};

// create exchange
export type CreateExchangeRequest = {
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  meetingAddress?: string;
};

export type CreateExchangeResponse = {
  status: number;
  message: string;
  payload: {
    user: string;
    team: string;
    glowave: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    address: string;
    meetingAddress: string;
    adminNotes: string[];
    _id: string;
    createdAt: string;
  };
};

//share glowave
export type ShareGlowaveResponse = {
  status: number;
  message: string;
  payload: {
    _id: string;
  };
};

// click widget
export type ClickWidgetResponse = {
  status: number;
  message: string;
  payload: {
    glowaveId: string;
    widgetId: string;
  };
};

// get glowave with template
export type GlowaveWithTemplate = {
  id: string;
  type: "glowave" | "template";
  name: string;
  glowaves?: {
    id: string;
    name: string;
    type: "glowave" | "template";
  }[];
};
export type GetGlowaveWithTemplateResponse = {
  status: number;
  message: string;
  payload: GlowaveWithTemplate[];
};
