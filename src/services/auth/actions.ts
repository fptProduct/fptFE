import axios, { axiosWithoutInterceptor } from "@/lib/axios";

import { AuthEndPoints } from "./constants";
import {
  RefreshTokenResponse,
  SenCodeResponse,
  VerifyCodeResponse,
} from "./types";

export const AuthActions = {
  SendCode: async (email: string) => {
    const res = await axios.post<SenCodeResponse>(AuthEndPoints.SendCode, {
      email,
    });
    return res.data;
  },
  VerifyCode: async (email: string, code: string) => {
    const res = await axios.post<VerifyCodeResponse>(AuthEndPoints.VerifyCode, {
      email,
      code,
    });
    return res.data;
  },

  RefreshToken: async (refreshToken: string) => {
    const res = await axiosWithoutInterceptor.post<RefreshTokenResponse>(
      AuthEndPoints.RefreshToken,
      {
        refreshToken,
      },
    );
    return res.data;
  },
};
