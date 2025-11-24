export type KycResponse = {
  status: number;
  message: string;
  payload: {
    accountLink: string;
  };
};
