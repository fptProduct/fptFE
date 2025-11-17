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
};

export type GetClientsRequest = {
  page: number;
  limit: number;
  q?: string;
  startAt?: string;
  endAt?: string;
  sortBy: string;
  orderBy: "asc" | "desc";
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
