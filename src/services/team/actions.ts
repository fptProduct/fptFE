import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { TeamEndPoints } from "./constants";
import { TeamGlowavesResponse, TeamMembersResponse } from "./types";

export const TeamActions = {
  GetTeamMembers: async () => {
    const { user } = useUserStores.getState();

    const res = await axios.get<TeamMembersResponse>(
      TeamEndPoints.GetTeamMembers.replace(":id", user!.team),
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
};
