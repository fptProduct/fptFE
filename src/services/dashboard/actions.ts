import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { DashboardEndPoints } from "./constants";
import { GetStatisticsRequest, GetStatisticsResponse } from "./types";

export const DashboardActions = {
  GetStatistics: async (data: GetStatisticsRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.GetStatistics.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },
};
