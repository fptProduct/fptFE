import axios from "@/lib/axios";

import { MembershipEndPoints } from "./constants";
import {
  MembershipOverviewResponse,
  MembershipRequest,
  MembershipResponse,
} from "./types";

export const MembershipActions = {
  BuyMembership: async (data: MembershipRequest) => {
    const res = await axios.post<MembershipResponse>(
      MembershipEndPoints.BuyMembership,
      data,
    );
    return res.data;
  },

  GetMembership: async () => {
    const res = await axios.get<MembershipOverviewResponse>(
      MembershipEndPoints.GetMembership,
    );
    return res.data;
  },
};
