import axios from "@/lib/axios";

import { IconEndPoints } from "./contants";
import {
  CreateGlowaveRequest,
  CreateGlowaveResponse,
  IconResponse,
} from "./types";

export const MesGlowaveActions = {
  GetListIcon: async () => {
    const r = await axios.get<IconResponse>(IconEndPoints.GetListIcon);
    return r.data;
  },
  CreateGlowave: async (data: Partial<CreateGlowaveRequest>) => {
    const r = await axios.post<CreateGlowaveResponse>(
      IconEndPoints.CreateGlowave,
      data,
    );
    return r.data;
  },
};
