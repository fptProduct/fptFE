import { useEffect, useState } from "react";

import { Trend } from "@/services/dashboard/types";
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
  // const handleError = useHandleError();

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
      suffix: "comptes",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  const [glowavePublishedChart, setGlowavePublishedChart] = useState<StatItem>({
    name: "GloWave publiées",
    value: 0,
    suffix: "gloWaves",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [glowaveOfflineChart, setGlowaveOfflineChart] = useState<StatItem>({
    name: "GloWave Hors ligne",
    value: 0,
    suffix: "gloWaves",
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
    suffix: "applications",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [viewsGlowaveChart, setviewsGlowaveChart] = useState<StatItem>({
    name: "Vues sur les GloWave",
    value: 0,
    suffix: "vues",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [numberOfShareChart, setNumberOfShareChart] = useState<StatItem>({
    name: "Nombre de partages réalisés",
    value: 0,
    suffix: "partages",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  useEffect(() => {
    // const fetchViewStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "VIEW",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setViewChart({
    //       ...viewChart,
    //       value: res.payload.total,
    //       change: res.payload.percentageChange,
    //       changeType: getTrend(res.payload.trend),
    //       dateType: res.payload.timeType,
    //       chartData: res.payload.data,
    //     });
    //   } catch (error) {
    //     handleError(error);
    //   }
    // };
    // const fetchShareStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "SHARE",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setShareChart({
    //       ...shareChart,
    //       value: res.payload.total,
    //       change: res.payload.percentageChange,
    //       changeType: getTrend(res.payload.trend),
    //       dateType: res.payload.timeType,
    //       chartData: res.payload.data,
    //     });
    //   } catch (error) {
    //     handleError(error);
    //   }
    // };

    // const fetchDownloadStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "DOWNLOAD",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setDownloadChart({
    //       ...downloadChart,
    //       value: res.payload.total,
    //       change: res.payload.percentageChange,
    //       changeType: getTrend(res.payload.trend),
    //       dateType: res.payload.timeType,
    //       chartData: res.payload.data,
    //     });
    //   } catch (error) {
    //     handleError(error);
    //   }
    // };

    // const fetchFollowStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "FOLLOW",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setFollowChart({
    //       ...followChart,
    //       value: res.payload.total,
    //       change: res.payload.percentageChange,
    //       changeType: getTrend(res.payload.trend),
    //       dateType: res.payload.timeType,
    //       chartData: res.payload.data,
    //     });
    //   } catch (error) {
    //     handleError(error);
    //   }
    // };

    setActiveCustomerAccountsChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setGlowavePublishedChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setGlowaveApplicationInstalledChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setviewsGlowaveChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setGlowaveOfflineChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setNumberOfShareChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));
  }, [dataRequest]);

  const charts = [
    activeCustomerAccountsChart,
    glowavePublishedChart,
    glowaveOfflineChart,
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
