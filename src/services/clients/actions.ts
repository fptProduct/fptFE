import axios from "@/lib/axios";

import { ClientsEndPoints } from "./constants";
import type {
  BlockClientResponse,
  BockClientRequest,
  GetClientsRequest,
  GetClientsResponse,
} from "./types";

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

  BlockClients: async (data: BockClientRequest) => {
    const res = await axios.put<BlockClientResponse>(
      ClientsEndPoints.BockClients,
      data,
    );
    return res.data;
  },
};
