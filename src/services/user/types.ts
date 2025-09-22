import type { ISuccessApi } from "../app/types";

export type IUserResponse = ISuccessApi<IUser>;

export type IUser = {
  _id: string;
  email: string;
  name: string;
  avatar: string;
  referralCode: string;
  isUpdatedProfile: false;
  additionalAddress: string;
  address: string;
  city: string;
  companyName: string;
  country: string;
  firstName: string;
  lastName: string;
  postalCode: string;
  isMembership: false;
  isVerified: false;
  team: string;
  userId: string;
  role: string;
};

export type IUserUpdate = {
  firstName: string;
  lastName: string;
  companyName?: string | null;
  address?: string | null;
  additionalAddress?: string | null;
  country?: string | null;
  city?: string | null;
  postalCode?: string | null;
};

export type BuyMemberShipRequest = {
  totalGlowaves: string;
  days: string;
};

export type BuyMemberShip = {
  team: string;
  user: string;
  totalGlowave: number;
  usedGlowave: number;
  expiredAt: string;
  isCancelSubscription: boolean;
  isTrial: boolean;
  voucher: string | null;
  amount: number;
  _id: string;
};

export type BuyMemberShipResponse = {
  status: boolean;
  message: string;
  data: BuyMemberShip;
};

export type DeleteUserResponse = {
  status: boolean;
  message: string;
};

export type UpdateEmailResponse = {
  status: boolean;
  message: string;
  payload: string;
};

export type NotificationSettingRequest = {
  glowaveEmail: boolean;
  glowaveFCM: boolean;
  adsEmail: boolean;
  adsFCM: boolean;
  exchangeEmail: boolean;
  exchangeFCM: boolean;
};

export type NotificationSettingResponse = ISuccessApi<{
  notificationSetting: NotificationSettingRequest;
  _id: string;
}>;
