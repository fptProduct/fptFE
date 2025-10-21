export type CreateSaleAccountRequest = {
  email: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  address?: string;
  additionalAddress?: string;
  country?: string;
  city?: string;
  postalCode?: string;
};

export type PayloadSaleAccount = {
  _id: string;
  email: string;
  userId: string;
  firstName: string;
  lastName: string;
  companyName: string;
  address: string;
  additionalAddress: string;
  country: string;
  city: string;
  postalCode: string;
  createdAt: string;
  countTeamMembers: number;
  countGlowaves: number;
  countTemplates: number;
  notificationsSent: number;
};

export type CreateSaleAccountResponse = {
  status: number;
  message: string;
  payload: PayloadSaleAccount;
};

// get sale account
export type GetSaleAccountRequest = {
  page: number;
  limit: number;
  q: string;
  startAt?: string;
  endAt?: string;
};

export type GetSaleAccountResponse = {
  status: number;
  message: string;
  payload: {
    data: PayloadSaleAccount[];
    total: number;
  };
};

// block sale account
export type BlockSaleAccountRequest = {
  saleIds: string[];
};
export type BLockSaleAccountResponse = {
  status: number;
  message: string;
};
