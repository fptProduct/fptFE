import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { Trend } from "@/services/dashboard/types";
import { useMembershipStore } from "@/services/membership/stores";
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
  const { tier } = useMembershipStore();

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
    changeType: "neutral",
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
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [followChart, setFollowChart] = useState<StatItem>({
    name: "Abonnés",
    value: 0,
    suffix: "abonnés",
    type: "number",
    change: 0,
    changeType: "neutral",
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
        setViewChart((prev) => ({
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
        setShareChart((prev) => ({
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
        setDownloadChart((prev) => ({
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
        setFollowChart((prev) => ({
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

    if (!user.adminRole && tier !== "FREE") {
      fetchViewStatistics();
      fetchShareStatistics();
      fetchDownloadStatistics();
      fetchFollowStatistics();
    }
  }, [dataRequest]);

  const charts = [viewChart, shareChart, downloadChart, followChart];

  return (
    <div className="relative">
      {tier === "FREE" && (
        <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center">
          Votre forfait Free ne permet pas d'utiliser cette statistique.
          Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette
          fonctionnalité.
        </div>
      )}
      <ChartDashboard
        title="Audience"
        charts={charts}
        setDataRequest={setDataRequest}
      />
    </div>
  );
};

export default AudienceStatistics;
