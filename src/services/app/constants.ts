import { RouteNames } from "./route-names";

export const AppName = "AppName";
export const AccessToken = AppName + "_access_token";
export const RefreshToken = AppName + "_refresh_token";
export const ReferralCode = AppName + "_referral_code";
export const PrivateToken = AppName + "_private_token";
export const AdminToken = AppName + "_A_token";
export const AdminReturnPath = AppName + "_A_return_path";
export const FcmToken = AppName + "_fcm_token";

export const getFcmTokenKey = (glowaveId: string) => `FcmToken${glowaveId}`;
export const ReferralCodeQuery = "referralCode";

export enum AppStatus {
  IDLE = "IDLE",
  INITIALIZED = "INITIALIZED",
}

export const SizeMb = 5;
export const FileMaxSize = 1024 * 1024 * SizeMb; // 5MB
export const FileAllowExtensions = [".jpg", ".jpeg", ".png"];

export const SlugRegex = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/;
export const LetterNumberSpecialCharacterRegex =
  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/;
export const EmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PAGE_TITLES: Record<string, string> = {
  [RouteNames.DashBoard]: "Dashboard",
  [RouteNames.MesGloWave]: "Ma GloWave Profile",
  // Add more routes and their corresponding titles here
};

export const SUBSCRIPTION_PLAN = {
  MONTH: 30,
  YEAR: 365,
};

export const CURRENT_PATH = "currentPath";

export const APP_VERSION =
  (import.meta.env.VITE_APP_VERSION as string | undefined) ?? "26.0";

export const INCLUDE_JOINED = "include_joined_glowave";
export const EXCLUDE_JOINED = "exclude_joined_glowave";
