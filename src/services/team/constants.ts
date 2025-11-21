export const TeamEndPoints = {
  GetTeamMembers: "/client/teams/:id/members",
  GetTeamGlowaves: "/client/teams/:id/glowaves",
  InviteMember: "/client/teams/:id/members",
  UpdateMember: "/client/teams/:id/members/:memberId",
  DeleteMember: "/client/teams/:id/members/:memberId",
  GetLeads: "/client/teams/:id/leads",
  DeleteLead: "/client/teams/:id/leads",
  UpdateLead: "/client/teams/:id/leads/:leadId",
  GetLeadDetail: "/client/teams/:id/leads/:leadId",
  JoinTeam: "/client/teams/join",
};
