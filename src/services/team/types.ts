// team members types
export type User = {
  email: string;
  firstName: string;
  lastName: string;
  userId: string;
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
