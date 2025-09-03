import axios from "@/lib/axios";

import { MembershipEndPoints } from "./constants";
import { MembershipResponse } from "./types";

export const MembershipActions = {
  GetMembership: async () => {
    const res = await axios.get<MembershipResponse>(
      MembershipEndPoints.GetMembership,
    );
    return res.data;
  },
};
