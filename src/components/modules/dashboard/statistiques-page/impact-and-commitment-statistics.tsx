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

const ImpactAndCommitmentStatistics = () => {
  const handleError = useHandleError();

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [totalGloWaveSubscribersChart, setTotalGloWaveSubscribersChart] =
    useState<StatItem>({
      name: "Total abonnés aux GloWave",
      value: 0,
      suffix: "abonnés",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  const [totalNotificationsSentChart, setTotalNotificationsSentChart] =
    useState<StatItem>({
      name: "Total notifications envoyées",
      value: 0,
      suffix: "notifications",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  const [totalExchangeChart, setTotalExchangeChart] = useState<StatItem>({
    name: "Total échange de coordonnées",
    value: 0,
    suffix: "exchanges",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  useEffect(() => {
    const fetchTotalGloWaveSubscribersStatistics = async () => {
      const data: AdminStatisticsRequest = {
        type: "FOLLOW",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res = await StatisticsActions.AudienceAdmin(data);
        setTotalGloWaveSubscribersChart((prev) => ({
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

    const fetchNotificationsSentStatistics = async () => {
      const data: AdminStatisticsRequest = {
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res = await DashboardActions.NotificationsSentStatistics(data);
        setTotalNotificationsSentChart((prev) => ({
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

    const fetchTotalExchangeStatistics = async () => {
      const data: AdminStatisticsRequest = {
        type: "EXCHANGE",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };
      try {
        const res = await StatisticsActions.AudienceAdmin(data);
        setTotalExchangeChart((prev) => ({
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

    fetchTotalGloWaveSubscribersStatistics();
    fetchNotificationsSentStatistics();
    fetchTotalExchangeStatistics();
  }, [dataRequest]);

  const charts = [
    totalGloWaveSubscribersChart,
    totalNotificationsSentChart,
    totalExchangeChart,
  ];

  return (
    <ChartDashboard
      title="Impact et engagement"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default ImpactAndCommitmentStatistics;
