export type KycResponse = {
  status: number;
  message: string;
  payload: {
    accountLink: string;
  };
};

export type ExpressDashboardLinkResponse = {
  status: number;
  message: string;
  payload: {
    loginLink: string;
  };
};
