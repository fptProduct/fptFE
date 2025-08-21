export type SenCodeResponse = {
  status: boolean;
  message: string;
};

export type PayLoadResponse = {
  accessToken: string;
  refreshToken: string;
};

export type VerifyCodeResponse = {
  status: boolean;
  payload: PayLoadResponse;
  message: string;
};
