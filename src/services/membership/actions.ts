import axios from "@/lib/axios";

import { MembershipEndPoints } from "./constants";
import { MembershipRequest, MembershipResponse } from "./types";

export const MembershipActions = {
  BuyMembership: async (data: MembershipRequest) => {
    const res = await axios.post<MembershipResponse>(
      MembershipEndPoints.BuyMembership,
      data,
    );
    return res.data;
  },
};
