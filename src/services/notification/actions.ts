import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { NotificationEndPoints } from "./constants";
import {
  CreateNotificationRequest,
  CreateNotificationResponse,
  CreateNotificationTemplateRequest,
  CreateNotificationTemplateResponse,
  DeleteNotificationTemplateResponse,
  GetNotificationDetailResponse,
  GetNotificationRequest,
  GetNotificationResponse,
  GetNotificationTemplateDetailResponse,
  GetNotificationTemplateRequest,
  GetNotificationTemplateResponse,
  UpdateNotificationResponse,
  UpdateNotificationTemplateResponse,
} from "./types";

export const NotificationActions = {
  CreateNotification: async (data: CreateNotificationRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.post<CreateNotificationResponse>(
      NotificationEndPoints.CreateNotification.replace(":id", user!.team),
      data,
    );
    return res.data;
  },

  GetNotification: async (data: GetNotificationRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetNotificationResponse>(
      NotificationEndPoints.GetNotification.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },

  GetNotificationDetail: async (id: string) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetNotificationDetailResponse>(
      NotificationEndPoints.GetNotificationDetail.replace(
        ":id",
        user!.team,
      ).replace(":notificationId", id),
    );
    return res.data;
  },

  UpdateNotification: async (id: string, data: CreateNotificationRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.put<UpdateNotificationResponse>(
      NotificationEndPoints.UpdateNotification.replace(
        ":id",
        user!.team,
      ).replace(":notificationId", id),
      data,
    );
    return res.data;
  },

  DeleteNotification: async (id: string) => {
    const { user } = useUserStores.getState();
    const res = await axios.delete(
      NotificationEndPoints.DeleteNotification.replace(
        ":id",
        user!.team,
      ).replace(":notificationId", id),
    );
    return res.data;
  },

  CreateNotificationTemplate: async (
    data: CreateNotificationTemplateRequest,
  ) => {
    const { user } = useUserStores.getState();
    const res = await axios.post<CreateNotificationTemplateResponse>(
      NotificationEndPoints.CreateNotificationTemplate.replace(
        ":id",
        user!.team,
      ),
      data,
    );
    return res.data;
  },

  GetNotificationTemplate: async (data: GetNotificationTemplateRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetNotificationTemplateResponse>(
      NotificationEndPoints.GetNotificationTemplate.replace(":id", user!.team),
      { params: data },
    );
    return res.data;
  },

  GetNotificationTemplateDetail: async (id: string) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetNotificationTemplateDetailResponse>(
      NotificationEndPoints.GetNotificationTemplateDetail.replace(
        ":id",
        user!.team,
      ).replace(":templateId", id),
    );
    return res.data;
  },

  UpdateNotificationTemplate: async (
    id: string,
    data: CreateNotificationTemplateRequest,
  ) => {
    const { user } = useUserStores.getState();
    const res = await axios.put<UpdateNotificationTemplateResponse>(
      NotificationEndPoints.UpdateNotificationTemplate.replace(
        ":id",
        user!.team,
      ).replace(":templateId", id),
      data,
    );
    return res.data;
  },

  DeleteNotificationTemplate: async (id: string) => {
    const { user } = useUserStores.getState();
    const res = await axios.delete<DeleteNotificationTemplateResponse>(
      NotificationEndPoints.DeleteNotificationTemplate.replace(
        ":id",
        user!.team,
      ).replace(":templateId", id),
    );
    return res.data;
  },
};
