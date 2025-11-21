// team members types
export type User = {
  email: string;
  firstName: string;
  lastName: string;
  userId: string;
  avatar?: string;
};

export type Glowave = {
  name: string;
  glowaveId: string;
};

export type TeamMember = {
  _id: string;
  user: User;
  glowaves: Glowave[];
  role: string;
};

export type TeamMembersRequest = {
  glowave?: string;
  purpose?: string;
  q?: string;
  page?: number;
  limit?: number;
};

export type TeamMembersResponse = {
  status: number;
  message: string;
  payload: {
    data: TeamMember[];
    total: number;
  };
};

// team glowaves types
export type Glowaves = {
  _id: string;
  name: string;
};

export type TeamGlowavesResponse = {
  status: number;
  message: string;
  payload: Glowaves[];
};

// invite members types
export type InviteMembersRequest = {
  email: string;
  role: string;
  glowaves: string[];
};

export type InviteMembersPayload = {
  team: string;
  user: string;
  glowaves: string[];
  role: string;
  isAccepted: boolean;
  _id: string;
  confirmUrl: string;
};

export type InviteMembersResponse = {
  status: number;
  code: number;
  message: string;
  payload: InviteMembersPayload;
};

// update team members types
export type UserMember = {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  userId: string;
};

export type UpdateTeamMembersRequest = {
  role: string;
  // glowaves: string[];
};

export type UpdateTeamMembersResponse = {
  status: number;
  code: number;
  message: string;
  payload: {
    _id: string;
    user: UserMember;
    glowaves: string[];
    role: string;
  };
};

// delete team members types
export type DeleteTeamMembersRequest = {
  id: string;
  memberId: string;
};

export type DeleteTeamMembersResponse = {
  status: number;
  code: number;
  message: string;
  payload: string;
};

// get leads
export type Lead = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  createdAt: string;
  meetingAddress: string;
  adminNotes: string[];
  address: string;
  companyName: string;
  companyAddress: string;
  companySiret: string;
  companyPosition: string;
  companyWeb: string;
};

export type PayloadLeads = {
  data: Lead[];
  total: number;
};

export type GetLeadsRequest = {
  page: number;
  limit: number;
  q: string;
  startAt?: string;
  endAt?: string;
  glowaves?: string;
  sortBy: string;
  orderBy: "asc" | "desc";
};

export type GetLeadsResponse = {
  status: number;
  message: string;
  payload: PayloadLeads;
};

// delete lead
export type DeleteLeadRequest = {
  leadIds: string[];
};

export type DeleteLeadResponse = {
  status: number;
  message: string;
  payload: string[];
};

// update lead response types
export type UpdateLeadRequest = {
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  email: string;
  address?: string;
  meetingAddress?: string;
  adminNotes?: string[];
  companyName?: string;
  companyAddress?: string;
  companySiret?: string;
  companyPosition?: string;
  companyWeb?: string;
};

export type UpdateLeadResponse = {
  status: number;
  message: string;
  payload: Lead;
};

// get lead detail
export type GetLeadDetailResponse = {
  status: number;
  message: string;
  payload: Lead;
};
