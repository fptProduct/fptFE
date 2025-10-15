import axios from "@/lib/axios";

import { ClientsEndPoints } from "./constants";
import type { GetClientsRequest, GetClientsResponse } from "./types";

export const ClientActions = {
  GetClients: async (data?: GetClientsRequest) => {
    const res = await axios.get<GetClientsResponse>(
      ClientsEndPoints.GetClients,
      {
        params: data,
      },
    );
    return res.data;
  },
};
