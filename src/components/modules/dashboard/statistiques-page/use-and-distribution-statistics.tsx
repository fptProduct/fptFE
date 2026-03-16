import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { DashboardActions } from "@/services/dashboard/actions";
import { AdminStatisticsRequest, Trend } from "@/services/dashboard/types";
import { StatisticsActions } from "@/services/statistics/actions";
import { TimeType } from "@/services/statistics/types";

import { StatItem } from "./analytics-types";
import ChartDashboard from "./chart";

export type DataRequest = {
  startAt: string | undefined;
  endAt: string | undefined;
  timeType: TimeType;
  timeValue: string | undefined;
};

export const getTrend = (trend: Trend) => {
  switch (trend) {
    case "UP":
      return "positive";
    case "DOWN":
      return "negative";
    default:
      return "neutral";
  }
};

const UseAndDistributionStatistics = () => {
  const handleError = useHandleError();

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [activeCustomerAccountsChart, setActiveCustomerAccountsChart] =
    useState<StatItem>({
      name: "Compte clients actifs",
      value: 0,
      suffix: "compte",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  const [glowavePublishedChart, setGlowavePublishedChart] = useState<StatItem>({
    name: "GloWave Profile publiées",
    value: 0,
    suffix: "gloWave",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [
    glowaveApplicationInstalledChart,
    setGlowaveApplicationInstalledChart,
  ] = useState<StatItem>({
    name: "Application GloWave installé",
    value: 0,
    suffix: "application",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [viewsGlowaveChart, setViewsGlowaveChart] = useState<StatItem>({
    name: "Vues sur les GloWave",
    value: 0,
    suffix: "vue",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [numberOfShareChart, setNumberOfShareChart] = useState<StatItem>({
    name: "Nombre de partages réalisés",
    value: 0,
    suffix: "partage",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  useEffect(() => {
    const fetchActiveCustomerAccountsStatistics = async () => {
      const data: AdminStatisticsRequest = {
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res =
          await DashboardActions.ActiveCustomerAccountsStatistics(data);
        setActiveCustomerAccountsChart((prev) => ({
          ...prev,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        }));
      } catch (error) {
        handleError(error);
      }
    };

    const fetchGlowavePublishedStatistics = async () => {
      const data: AdminStatisticsRequest = {
        type: "PUBLISHED",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res = await DashboardActions.GlowavePublishedStatistics(data);
        setGlowavePublishedChart((prev) => ({
          ...prev,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        }));
      } catch (error) {
        handleError(error);
      }
    };

    const fetchGlowaveApplicationInstalledStatistics = async () => {
      const data: AdminStatisticsRequest = {
        type: "DOWNLOAD",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res = await StatisticsActions.AudienceAdmin(data);
        setGlowaveApplicationInstalledChart((prev) => ({
          ...prev,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        }));
      } catch (error) {
        handleError(error);
      }
    };

    const fetchViewsGlowaveStatistics = async () => {
      const data: AdminStatisticsRequest = {
        type: "VIEW",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res = await DashboardActions.WaterSavingsStatistics(data);
        setViewsGlowaveChart((prev) => ({
          ...prev,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        }));
      } catch (error) {
        handleError(error);
      }
    };

    const fetchNumberOfShareStatistics = async () => {
      const data: AdminStatisticsRequest = {
        type: "SHARE",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res = await StatisticsActions.AudienceAdmin(data);
        setNumberOfShareChart((prev) => ({
          ...prev,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        }));
      } catch (error) {
        handleError(error);
      }
    };

    fetchActiveCustomerAccountsStatistics();
    fetchGlowavePublishedStatistics();
    fetchGlowaveApplicationInstalledStatistics();
    fetchViewsGlowaveStatistics();
    fetchNumberOfShareStatistics();
  }, [dataRequest]);

  const charts = [
    activeCustomerAccountsChart,
    glowavePublishedChart,
    glowaveApplicationInstalledChart,
    viewsGlowaveChart,
    numberOfShareChart,
  ];

  return (
    <ChartDashboard
      title="Utilisation et diffusion"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default UseAndDistributionStatistics;
