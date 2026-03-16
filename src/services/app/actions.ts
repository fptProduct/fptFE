import queryString from "query-string";

import {
  AccessToken,
  AdminReturnPath,
  AdminToken,
  FcmToken,
  getFcmTokenKey,
  PrivateToken,
  ReferralCode,
  ReferralCodeQuery,
  RefreshToken,
} from "./constants";
import { useAppStore } from "./stores";

export const AppActions = {
  setState: useAppStore.setState,
  getState: useAppStore.getState,

  // Access Token
  setAccessToken: (token: string = "") =>
    localStorage.setItem(AccessToken, token),
  getAccessToken: () => localStorage.getItem(AccessToken),
  removeAccessToken: () => localStorage.removeItem(AccessToken),

  // Refresh Token
  setRefreshToken: (refreshToken: string = "") =>
    localStorage.setItem(RefreshToken, refreshToken),
  getRefreshToken: () => localStorage.getItem(RefreshToken),
  removeRefreshToken: () => localStorage.removeItem(RefreshToken),

  // Referral Code
  getLSReferralCode: () => {
    const parsed = queryString.parse(location.search);
    if (parsed[ReferralCodeQuery]) return parsed[ReferralCodeQuery] as string;
    return localStorage.getItem(ReferralCode);
  },
  setLSReferralCode: (code: string) => localStorage.setItem(ReferralCode, code),
  removeLSReferralCode: () => localStorage.removeItem(ReferralCode),

  // Private token
  setPrivateToken: (token: string = "") =>
    localStorage.setItem(PrivateToken, token),
  getPrivateToken: () => localStorage.getItem(PrivateToken),
  removePrivateToken: () => localStorage.removeItem(PrivateToken),

  // Locale
  setLocale: (locale: string) => localStorage.setItem("locale", locale),
  getLocale: () => localStorage.getItem("locale"),

  // FCM Token
  setFcmToken: (token: string = "") => localStorage.setItem(FcmToken, token),
  getFcmToken: () => localStorage.getItem(FcmToken),
  removeFcmToken: () => localStorage.removeItem(FcmToken),

  getFcmTokenByGlowave: (glowaveId: string) =>
    localStorage.getItem(getFcmTokenKey(glowaveId)),
  setFcmTokenByGlowave: (glowaveId: string, token: string) =>
    localStorage.setItem(getFcmTokenKey(glowaveId), token),
  removeFcmTokenByGlowave: (glowaveId: string) =>
    localStorage.removeItem(getFcmTokenKey(glowaveId)),

  // Admin Token
  setAdminToken: (token: string = "") =>
    localStorage.setItem(AdminToken, token),
  getAdminToken: () => localStorage.getItem(AdminToken),
  removeAdminToken: () => localStorage.removeItem(AdminToken),

  setAdminReturnPath: (path: string = "") =>
    localStorage.setItem(AdminReturnPath, path),
  getAdminReturnPath: () => localStorage.getItem(AdminReturnPath),
  removeAdminReturnPath: () => localStorage.removeItem(AdminReturnPath),

  logout: () => {
    AppActions.removeAccessToken();
    AppActions.removePrivateToken();
    AppActions.removeRefreshToken();
    AppActions.removeLSReferralCode();
    AppActions.removeAdminToken();
    AppActions.removeAdminReturnPath();
  },
};
