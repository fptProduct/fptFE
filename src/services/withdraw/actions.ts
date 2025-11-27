import axios from "@/lib/axios";

import { WithdrawEndPoints } from "./constants";
import type { WithdrawRequest, WithdrawResponse } from "./types";

export const WithdrawActions = {
  async Withdraw(data: WithdrawRequest) {
    const res = await axios.post<WithdrawResponse>(
      WithdrawEndPoints.Withdraw,
      data,
    );
    return res.data;
  },
};
