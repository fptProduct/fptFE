import axios from "@/lib/axios";

import { GlowaveEndPoints } from "./constants";
import {
  CreateGlowaveRequest,
  CreateGlowaveResponse,
  GetGlowaveResponse,
} from "./types";

export const GlowaveActions = {
  CreateGlowave: async (data: CreateGlowaveRequest) => {
    const res = await axios.post<CreateGlowaveResponse>(
      GlowaveEndPoints.CreateGlowave,
      data,
    );
    return res.data;
  },

  GetGlowave: async (
    limit: number = 10,
    page: number = 1,
    isPublished: boolean = true,
  ) => {
    const res = await axios.get<GetGlowaveResponse>(
      GlowaveEndPoints.GetGlowave,
      {
        params: {
          limit,
          page,
          isPublished,
        },
      },
    );
    return res.data;
  },
};
