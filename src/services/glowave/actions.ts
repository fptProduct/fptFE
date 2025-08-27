import axios from "@/lib/axios";

import { GlowaveEndPoints } from "./constants";
import {
  CreateGlowaveRequest,
  CreateGlowaveResponse,
  CreateGlowaveTemplateRequest,
  CreateGlowaveTemplateResponse,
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
  CreateGlowaveTemplates: async (data: CreateGlowaveTemplateRequest) => {
    const res = await axios.post<CreateGlowaveTemplateResponse>(
      GlowaveEndPoints.CreateGlowaveTemplates,
      data,
    );
    return res.data;
  },
};
