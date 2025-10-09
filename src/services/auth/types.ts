export type SenCodeResponse = {
  status: number;
  message: string;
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
