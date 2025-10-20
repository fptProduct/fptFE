import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { Trend } from "@/services/dashboard/types";
import { StatisticsActions } from "@/services/statistics/actions";
import { AudienceRequest, TimeType } from "@/services/statistics/types";
import { useUserStores } from "@/services/user/stores";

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

const AudienceStatistics = () => {
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [viewChart, setViewChart] = useState<StatItem>({
    name: "Nombre de vues",
    value: 0,
    suffix: "vues",
    type: "number",
    change: 0,
    changeType: "positive",
    dateType: "month",
    chartData: [],
  });

  const [shareChart, setShareChart] = useState<StatItem>({
    name: "Nombre de partages",
    value: 0,
    suffix: "partages",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [downloadChart, setDownloadChart] = useState<StatItem>({
    name: "Applications installées",
    value: 0,
    suffix: "installations",
    type: "number",
    change: 0,
    changeType: "negative",
    dateType: "month",
    chartData: [],
  });

  const [followChart, setFollowChart] = useState<StatItem>({
    name: "Abonnés",
    value: 0,
    suffix: "abonnés",
    type: "number",
    change: 0,
    changeType: "negative",
    dateType: "month",
    chartData: [],
  });

  useEffect(() => {
    const fetchViewStatistics = async () => {
      const data: AudienceRequest = {
        type: "VIEW",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setViewChart({
          ...viewChart,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        });
      } catch (error) {
        handleError(error);
      }
    };
    const fetchShareStatistics = async () => {
      const data: AudienceRequest = {
        type: "SHARE",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setShareChart({
          ...shareChart,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        });
      } catch (error) {
        handleError(error);
      }
    };

    const fetchDownloadStatistics = async () => {
      const data: AudienceRequest = {
        type: "DOWNLOAD",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setDownloadChart({
          ...downloadChart,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        });
      } catch (error) {
        handleError(error);
      }
    };

    const fetchFollowStatistics = async () => {
      const data: AudienceRequest = {
        type: "FOLLOW",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setFollowChart({
          ...followChart,
          value: res.payload.total,
          change: res.payload.percentageChange,
          changeType: getTrend(res.payload.trend),
          dateType: res.payload.timeType,
          chartData: res.payload.data,
        });
      } catch (error) {
        handleError(error);
      }
    };

    if (!user.adminRole) {
      fetchViewStatistics();
      fetchShareStatistics();
      fetchDownloadStatistics();
      fetchFollowStatistics();
    }
  }, [dataRequest]);

  const charts = [viewChart, shareChart, downloadChart, followChart];

  return (
    <ChartDashboard
      title="Audience"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default AudienceStatistics;
