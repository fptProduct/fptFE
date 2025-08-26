import axios from "@/lib/axios";

import { GlowaveEndPoints } from "./constants";
import {
  CreateGlowaveRequest,
  CreateGlowaveResponse,
  GetDetailGlowaveResponse,
  GetGlowaveRequest,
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

  GetGlowave: async (data: GetGlowaveRequest) => {
    const res = await axios.get<GetGlowaveResponse>(
      GlowaveEndPoints.GetGlowave,
      {
        params: {
          limit: data.limit,
          page: data.page,
          isPublished: data.isPublished,
        },
      },
    );
    return res.data;
  },

  GetDetailGlowave: async (id: string) => {
    const res = await axios.get<GetDetailGlowaveResponse>(
      GlowaveEndPoints.GetDetailGlowave.replace(":id", id),
    );
    return res.data;
  },
};
