import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { useMembershipStore } from "@/services/membership/stores";
import { StatisticsActions } from "@/services/statistics/actions";
import { AudienceRequest } from "@/services/statistics/types";
import { useUserStores } from "@/services/user/stores";

import { StatItem } from "./analytics-types";
import { DataRequest, getTrend } from "./audience-statistics";
import ChartDashboard from "./chart";

const NotificationStatistics = () => {
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);
  const { tier } = useMembershipStore();

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [notificationSentChart, setNotificationSentChart] = useState<StatItem>({
    name: "Notifications envoyées",
    value: 0,
    suffix: "envoyées",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [notificationsViewedchart, setNotificationsViewedchart] =
    useState<StatItem>({
      name: "Notifications consultées",
      value: 0,
      suffix: "consultées",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  const [consultationRateChart, setConsultationRateChart] = useState<StatItem>({
    name: "Taux de consultation",
    value: 0,
    suffix: "",
    type: "percentage",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  useEffect(() => {
    const fetchNotificationSentChartStatistics = async () => {
      const data: AudienceRequest = {
        type: "NOTIFICATION",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setNotificationSentChart({
          ...notificationSentChart,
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

    const fetchNotificationsViewedStatistics = async () => {
      const data: AudienceRequest = {
        type: "VIEW",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setNotificationsViewedchart({
          ...notificationsViewedchart,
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
    const fetchConsultationRateStatistics = async () => {
      const data: AudienceRequest = {
        type: "SHARE",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setConsultationRateChart({
          ...consultationRateChart,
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

    if (!user.adminRole && tier !== "FREE") {
      fetchNotificationSentChartStatistics();
      fetchNotificationsViewedStatistics();
      fetchConsultationRateStatistics();
    }
  }, [dataRequest]);

  const charts = [
    notificationSentChart,
    notificationsViewedchart,
    consultationRateChart,
  ];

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
        title="Notifications Push"
        charts={charts}
        setDataRequest={setDataRequest}
      />
    </div>
  );
};

export default NotificationStatistics;
