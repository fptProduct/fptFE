export type SenCodeResponse = {
  status: number;
  message: string;
  payload: {
    emailExists: boolean;
  };
};

export type PayLoadResponse = {
  accessToken: string;
  refreshToken: string;
};

export type VerifyCodeResponse = {
  status: number;
  payload: PayLoadResponse;
  message: string;
};

// refresh token
export type RefreshTokenResponse = {
  status: number;
  message: string;
  payload: {
    accessToken: string;
    refreshToken: string;
  };
};
