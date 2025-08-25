import axios from "@/lib/axios";

import { GlowaveEndPoints } from "./constants";
import { CreateGlowaveRequest, CreateGlowaveResponse } from "./types";

export const GlowaveActions = {
  CreateGlowave: async (data: CreateGlowaveRequest) => {
    const res = await axios.post<CreateGlowaveResponse>(
      GlowaveEndPoints.CreateGlowave,
      data,
    );
    return res.data;
  },
};
