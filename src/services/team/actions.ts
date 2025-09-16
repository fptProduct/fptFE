import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { TeamEndPoints } from "./constants";
import {
  DeleteLeadRequest,
  DeleteLeadResponse,
  DeleteTeamMembersResponse,
  GetLeadsRequest,
  GetLeadsResponse,
  InviteMembersRequest,
  InviteMembersResponse,
  TeamGlowavesResponse,
  TeamMembersRequest,
  TeamMembersResponse,
} from "./types";

export const TeamActions = {
  GetTeamMembers: async (data?: TeamMembersRequest) => {
    const { user } = useUserStores.getState();

    const res = await axios.get<TeamMembersResponse>(
      TeamEndPoints.GetTeamMembers.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },

  GetTeamGlowaves: async () => {
    const { user } = useUserStores.getState();

    const res = await axios.get<TeamGlowavesResponse>(
      TeamEndPoints.GetTeamGlowaves.replace(":id", user!.team),
    );
    return res.data;
  },

  InviteMember: async (data: InviteMembersRequest) => {
    const { user } = useUserStores.getState();

    const res = await axios.post<InviteMembersResponse>(
      TeamEndPoints.InviteMember.replace(":id", user!.team),
      data,
    );
    return res.data;
  },

  DeleteMember: async (memberId: string) => {
    const { user } = useUserStores.getState();

    const res = await axios.delete<DeleteTeamMembersResponse>(
      TeamEndPoints.DeleteMember.replace(":id", user!.team).replace(
        ":memberId",
        memberId,
      ),
    );
    return res.data;
  },

  GetLeads: async (data: GetLeadsRequest) => {
    const { user } = useUserStores.getState();

    const res = await axios.get<GetLeadsResponse>(
      TeamEndPoints.GetLeads.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },

  DeleteLead: async (data: DeleteLeadRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.delete<DeleteLeadResponse>(
      TeamEndPoints.DeleteLead.replace(":id", user!.team),
      {
        data,
      },
    );
    return res.data;
  },
};
