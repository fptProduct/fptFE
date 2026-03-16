export type Clients = {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  userId: string;
  createdAt: string;
  countTeamMembers: number;
  countGlowaves: number;
  countTemplates: number;
  notificationsSent: number;
  countPVC: number;
  moneyUsed: number;
  membership: {
    _id: string;
    expiredAt: string;
    tier: "FREE" | "BASIC" | "PREMIUM";
    paymentType: "MONTHLY" | "YEARLY";
    isTrial: boolean;
    amount: number;
    totalGlowave: number;
  };
};

export type GetClientsRequest = {
  page: number;
  limit: number;
  q?: string;
  startAt?: string;
  endAt?: string;
  sortBy: string;
  orderBy: "asc" | "desc";
  membership?: string;
};

export type GetClientsResponse = {
  status: number;
  message: string;
  payload: {
    data: Clients[];
    total: number;
  };
};

// block clients account
export type BockClientRequest = {
  clientIds: string[];
};

export type BlockClientResponse = {
  status: number;
  message: string;
};

export type GetClientDetailResponse = {
  status: number;
  message: string;
  payload: {
    impersonationToken: string;
  };
};
