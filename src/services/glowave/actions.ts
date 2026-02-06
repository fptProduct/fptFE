import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { GlowaveEndPoints } from "./constants";
import {
  ClickWidgetResponse,
  CreateExchangeRequest,
  CreateExchangeResponse,
  CreateGlowaveRequest,
  CreateGlowaveResponse,
  CreateGlowaveTemplatesRequest,
  CreateGlowaveTemplatesResponse,
  DeleteGlowaveRequest,
  DeleteGlowaveTemplatesRequest,
  DeleteMemberFromGlowaveRequest,
  DeleteMemberFromGlowaveResponse,
  DuplicateGlowaveRequest,
  DuplicateGlowaveResponse,
  DuplicateGlowaveTemplatesRequest,
  FollowGlowaveResponse,
  GetDetailGlowaveResponse,
  GetGlowaveRequest,
  GetGlowaveResponse,
  GetGlowaveTemplatesDetail,
  GetGlowaveTemplatesResponse,
  GetGlowaveWithTemplateResponse,
  InviteMemberGlowaveRequest,
  InviteMemberGlowaveResponse,
  PublicGlowaveResponse,
  ShareGlowaveResponse,
  UpdateGlowaveRequest,
  UpdateGlowaveResponse,
  UpdateGlowaveTemplatesRequest,
  UpdateGlowaveTemplatesResponse,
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
          q: data.q,
        },
      },
    );
    return res.data;
  },
  CreateGlowaveTemplates: async (data: CreateGlowaveTemplatesRequest) => {
    const res = await axios.post<CreateGlowaveTemplatesResponse>(
      GlowaveEndPoints.CreateGlowaveTemplates,
      data,
    );
    return res.data;
  },

  GetDetailGlowave: async (
    id: string,
    fcmToken?: string | null,
    options?: { incrementView?: boolean },
  ) => {
    const res = await axios.get<GetDetailGlowaveResponse>(
      GlowaveEndPoints.GetDetailGlowave.replace(":id", id),
      {
        params: {
          fcmToken: fcmToken ?? undefined,
          incrementView: options?.incrementView === true ? "true" : undefined,
        },
      },
    );
    return res.data;
  },

  UpdateGlowave: async (id: string, data: UpdateGlowaveRequest) => {
    const res = await axios.put<UpdateGlowaveResponse>(
      GlowaveEndPoints.UpdateGlowave.replace(":id", id),
      data,
    );
    return res.data;
  },

  GetGlowaveTemplates: async (data: GetGlowaveRequest) => {
    const res = await axios.get<GetGlowaveTemplatesResponse>(
      GlowaveEndPoints.GetGlowaveTemplates,
      {
        params: {
          limit: data.limit,
          page: data.page,
          isPublished: data.isPublished,
          q: data.q,
        },
      },
    );
    return res.data;
  },

  DeleteGlowave: async (data: DeleteGlowaveRequest) => {
    const res = await axios.delete(GlowaveEndPoints.DeleteGlowave, {
      data,
    });
    return res.data;
  },

  DeleteGlowaveTemplates: async (data: DeleteGlowaveTemplatesRequest) => {
    const res = await axios.delete(GlowaveEndPoints.DeleteGlowaveTemplates, {
      data,
    });
    return res.data;
  },

  GetGlowaveTemplatesDetail: async (id: string) => {
    const res = await axios.get<GetGlowaveTemplatesDetail>(
      GlowaveEndPoints.GetGlowaveTemplatesDetail.replace(":id", id),
    );
    return res.data;
  },

  UpdateGlowaveTemplates: async (
    id: string,
    data: UpdateGlowaveTemplatesRequest,
  ) => {
    const res = await axios.put<UpdateGlowaveTemplatesResponse>(
      GlowaveEndPoints.UpdateGlowaveTemplates.replace(":id", id),
      data,
    );
    return res.data;
  },

  PublicGlowave: async (id: string) => {
    const res = await axios.get<PublicGlowaveResponse>(
      GlowaveEndPoints.PublicGlowave.replace(":id", id),
    );
    return res.data;
  },

  DuplicateGlowave: async (data: DuplicateGlowaveRequest) => {
    const res = await axios.post<DuplicateGlowaveResponse>(
      GlowaveEndPoints.DuplicateGlowave,
      data,
    );
    return res.data;
  },

  DuplicateGlowaveTemplates: async (data: DuplicateGlowaveTemplatesRequest) => {
    const res = await axios.post<DuplicateGlowaveResponse>(
      GlowaveEndPoints.DuplicateGlowaveTemplates,
      data,
    );
    return res.data;
  },

  FollowGlowave: async (id: string) => {
    const res = await axios.post<FollowGlowaveResponse>(
      GlowaveEndPoints.FollowGlowave.replace(":id", id),
    );
    return res.data;
  },
  InviteMemberGlowave: async (id: string, data: InviteMemberGlowaveRequest) => {
    const res = await axios.post<InviteMemberGlowaveResponse>(
      GlowaveEndPoints.InviteMemberGlowave.replace(":id", id),
      data,
    );
    return res.data;
  },

  DeleteMemberGlowave: async (
    id: string,
    data: DeleteMemberFromGlowaveRequest,
  ) => {
    const res = await axios.delete<DeleteMemberFromGlowaveResponse>(
      GlowaveEndPoints.DeleteMemberGlowave.replace(":id", id),
      {
        data,
      },
    );
    return res.data;
  },

  // create exchange glowave (lead)
  CreateExchangeGlowave: async (id: string, data: CreateExchangeRequest) => {
    const res = await axios.post<CreateExchangeResponse>(
      GlowaveEndPoints.CreateExchangeGlowave.replace(":id", id),
      data,
    );
    return res.data;
  },

  //share glowave
  ShareGlowave: async (id: string) => {
    const res = await axios.post<ShareGlowaveResponse>(
      GlowaveEndPoints.ShareGlowave.replace(":id", id),
    );
    return res.data;
  },

  ClickWidget: async (glowaveId: string, widgetId: string) => {
    const res = await axios.post<ClickWidgetResponse>(
      GlowaveEndPoints.ClickWidget.replace(":id", glowaveId),
      {
        widgetId,
      },
    );
    return res.data;
  },

  OnInstallation: async (glowaveId: string) => {
    const res = await axios.post(
      GlowaveEndPoints.OnInstallation.replace(":id", glowaveId),
    );
    return res.data;
  },

  UpdateFcmToken: async (
    glowaveId: string,
    oldFcmToken: string,
    newFcmToken: string,
  ) => {
    const res = await axios.patch(
      GlowaveEndPoints.UpdateFcmToken.replace(":id", glowaveId),
      { oldFcmToken, newFcmToken },
    );
    return res.data;
  },

  GetGlowaveWithTemplate: async () => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetGlowaveWithTemplateResponse>(
      GlowaveEndPoints.GetGlowaveWithTemplate.replace(":teamId", user!.team),
    );
    return res.data;
  },
};
