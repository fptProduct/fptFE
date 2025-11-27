import axios from "@/lib/axios";

import { KycEndPoints } from "./constants";
import type { KycResponse } from "./types";

export const KycActions = {
  CreateKyc: async () => {
    const res = await axios.post<KycResponse>(KycEndPoints.CreateKycLink);

    return res.data;
  },
};
