import axios from "@/lib/axios";

import { AdminStatisticsRequest } from "../dashboard/types";
import { useUserStores } from "../user/stores";

import { StatisticsPoints } from "./constants";
import {
  AudienceAdminResponse,
  AudienceRequest,
  AudienceResponse,
  PVCSubscriptionStatisticsRequest,
  PVCSubscriptionStatisticsResponse,
  WidgetOverviewRequest,
  WidgetOverviewResponse,
  WidgetStatisticsRequest,
  WidgetStatisticsResponse,
} from "./types";

export const StatisticsActions = {
  AudienceStatistics: async (data: AudienceRequest) => {
    const { user } = useUserStores.getState();

    const res = await axios.get<AudienceResponse>(
      StatisticsPoints.AudienceStatistics.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },

  WidgetOverview: async (data: WidgetOverviewRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<WidgetOverviewResponse>(
      StatisticsPoints.WidgetOverview.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },

  WidgetAdminOverview: async (data: WidgetOverviewRequest) => {
    const res = await axios.get<WidgetOverviewResponse>(
      StatisticsPoints.WidgetAdminOverview,
      {
        params: data,
      },
    );
    return res.data;
  },

  WidgetStatistics: async (widgetId: string, data: WidgetStatisticsRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<WidgetStatisticsResponse>(
      StatisticsPoints.WidgetStatistics.replace(":id", user!.team).replace(
        ":widgetId",
        widgetId,
      ),
      {
        params: data,
      },
    );
    return res.data;
  },

  IconStatistics: async (iconId: string, data: WidgetStatisticsRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<WidgetStatisticsResponse>(
      StatisticsPoints.IconStatistics.replace(":id", user!.team).replace(
        ":iconId",
        iconId,
      ),
      {
        params: data,
      },
    );
    return res.data;
  },

  IconAdminStatistics: async (
    iconId: string,
    data: WidgetStatisticsRequest,
  ) => {
    const res = await axios.get<WidgetStatisticsResponse>(
      StatisticsPoints.IconAdminStatistics.replace(":iconId", iconId),
      {
        params: data,
      },
    );
    return res.data;
  },

  PVCSubscriptionStatistics: async (data: PVCSubscriptionStatisticsRequest) => {
    const res = await axios.get<PVCSubscriptionStatisticsResponse>(
      StatisticsPoints.PVCSubscriptionStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  AudienceAdmin: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<AudienceAdminResponse>(
      StatisticsPoints.AudienceAdmin,
      {
        params: data,
      },
    );
    return res.data;
  },
};
