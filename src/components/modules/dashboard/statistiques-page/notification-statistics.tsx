import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { useMembershipStore } from "@/services/membership/stores";
import { StatisticsActions } from "@/services/statistics/actions";
import { AudienceRequest } from "@/services/statistics/types";

import CheckFree from "../dashboard-page/check-free";

import { StatItem } from "./analytics-types";
import { DataRequest, getTrend } from "./audience-statistics";
import ChartDashboard from "./chart";

const NotificationStatistics = () => {
  const handleError = useHandleError();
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
    change: undefined,
    changeType: undefined,
    dateType: undefined,
    chartData: undefined,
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
        setNotificationSentChart((prev) => ({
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

    const fetchNotificationsViewedStatistics = async () => {
      const data: AudienceRequest = {
        type: "READ_NOTIFICATION",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setNotificationsViewedchart((prev) => ({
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

    // const fetchConsultationRateStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "SHARE",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setConsultationRateChart((prev) => ({
    //       ...prev,
    //       value: res.payload.total,
    //       change: res.payload.percentageChange,
    //       changeType: getTrend(res.payload.trend),
    //       dateType: res.payload.timeType,
    //       chartData: res.payload.data,
    //     }));
    //   } catch (error) {
    //     handleError(error);
    //   }
    // };

    if (tier !== null && tier !== "FREE") {
      fetchNotificationSentChartStatistics();
      fetchNotificationsViewedStatistics();
      // fetchConsultationRateStatistics();
    }
  }, [dataRequest, tier]);

  useEffect(() => {
    if (tier === null || tier === "FREE") {
      return;
    }

    if (!notificationSentChart.value) {
      setConsultationRateChart((prev) => ({
        ...prev,
        value: 0,
      }));
      return;
    }

    setConsultationRateChart((prev) => ({
      ...prev,
      value:
        (notificationsViewedchart.value / notificationSentChart.value) * 100 ||
        0,
    }));
  }, [tier, notificationSentChart.value, notificationsViewedchart.value]);

  const charts = [
    notificationSentChart,
    notificationsViewedchart,
    consultationRateChart,
  ];

  return (
    <div className="relative">
      {tier === "FREE" && <CheckFree className="lg:text-base" />}
      <ChartDashboard
        title="Notifications Push"
        charts={charts}
        setDataRequest={setDataRequest}
      />
    </div>
  );
};

export default NotificationStatistics;
