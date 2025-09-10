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
  glowave: string;
  purpose: string;
};

export type TeamMembersResponse = {
  status: number;
  message: string;
  payload: TeamMember[];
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
};

export type InviteMembersResponse = {
  status: number;
  code: number;
  message: string;
  payload: InviteMembersPayload;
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
