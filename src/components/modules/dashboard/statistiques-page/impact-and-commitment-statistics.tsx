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

const ImpactAndCommitmentStatistics = () => {
  // const handleError = useHandleError();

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

  const [totalValidatedReferralsChart, setTotalValidatedReferralsChart] =
    useState<StatItem>({
      name: "Total parrainage validés",
      value: 0,
      suffix: "parrainages",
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

    setTotalGloWaveSubscribersChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setTotalNotificationsSentChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setTotalValidatedReferralsChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));

    setTotalExchangeChart((prev) => ({
      ...prev,
      value: 0,
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    }));
  }, [dataRequest]);

  const charts = [
    totalGloWaveSubscribersChart,
    totalNotificationsSentChart,
    totalExchangeChart,
    totalValidatedReferralsChart,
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
