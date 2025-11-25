import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { DashboardEndPoints } from "./constants";
import {
  AdminStatisticsRequest,
  GetStatisticsRequest,
  GetStatisticsResponse,
} from "./types";

export const DashboardActions = {
  GetStatistics: async (data: GetStatisticsRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.GetStatistics.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },

  SaleAccountCreatedStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.SaleAccountCreatedStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  ActiveCustomerAccountsStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.ActiveCustomerAccountsStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  CustomerTrialAccountsStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.CustomerTrialAccountsStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  GlowavePublishedStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.GlowavePublishedStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  PVCCardsOrderedStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.PVCCardsOrderedStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  NotificationsSentStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.NotificationsSentStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  WaterSavingsStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.WaterSavingsStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  CAGeneratedStatistics: async (data: AdminStatisticsRequest) => {
    const res = await axios.get<GetStatisticsResponse>(
      DashboardEndPoints.CAgeneratedStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },
};
