import axios from "@/lib/axios";

import { KycEndPoints } from "./constants";
import type { ExpressDashboardLinkResponse, KycResponse } from "./types";

export const KycActions = {
  CreateKyc: async () => {
    const res = await axios.post<KycResponse>(KycEndPoints.CreateKycLink);

    return res.data;
  },

  ExpressDashboardLink: async () => {
    const res = await axios.post<ExpressDashboardLinkResponse>(
      KycEndPoints.ExpressDashboardLink,
    );
    return res.data;
  },
};
