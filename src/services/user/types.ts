import type { ISuccessApi } from "../app/types";

export type IUserResponse = ISuccessApi<IUser>;

export type IUser = {
  _id: string;
  email: string;
  name: string;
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
};

export type IUserUpdate = {
  firstName: string;
  lastName: string;
  companyName: string;
  address: string;
  additionalAddress: string | undefined;
  country: string;
  city: string;
  postalCode: string;
};
