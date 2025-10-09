import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { Trend } from "@/services/dashboard/types";
import { StatisticsActions } from "@/services/statistics/actions";
import { AudienceRequest, TimeType } from "@/services/statistics/types";

import { StatItem } from "./analytics-types";
import ChartDashboard from "./chart";

export type DataRequest = {
  startAt: string | undefined;
  endAt: string | undefined;
  timeType: TimeType;
  timeValue: string | undefined;
};

const AudienceStatistics = () => {
  const handleError = useHandleError();
  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [chart1, setChart1] = useState<StatItem>({
    name: "Nombre de vues",
    value: 0,
    suffix: "vues",
    type: "number",
    change: 0,
    changeType: "positive",
    dateType: "day",
    chartData: [],
  });
  const [chart2, setChart2] = useState<StatItem>({
    name: "Nombre de partages",
    value: 0,
    suffix: "partages",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "day",
    chartData: [],
  });

  const [chart3, setChart3] = useState<StatItem>({
    name: "Applications installées",
    value: 0,
    suffix: "installations",
    type: "number",
    change: 0,
    changeType: "negative",
    dateType: "day",
    chartData: [],
  });

  const getTrend = (trend: Trend) => {
    switch (trend) {
      case "UP":
        return "positive";
      case "DOWN":
        return "negative";
      default:
        return "neutral";
    }
  };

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
        setChart1({
          ...chart1,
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

    fetchViewStatistics();

    setChart2({
      ...chart2,
      value: 510,
      change: 12.8,
      chartData: [
        { date: "2025-08-29T17:00:00.000", value: 400 },
        { date: "2025-08-29T17:00:00.000", value: 100 },
        { date: "2025-08-29T17:00:00.000", value: 5 },
        { date: "2025-08-29T17:00:00.000", value: 5 },
      ],
    });

    setChart3({
      ...chart3,
      value: 10000,
      change: 12.8,
      chartData: [
        { date: "2025-08-29T17:00:00.000", value: 2000 },
        { date: "2025-08-29T17:00:00.000", value: 5000 },
        { date: "2025-08-29T17:00:00.000", value: 2000 },
        { date: "2025-08-29T17:00:00.000", value: 1000 },
      ],
    });
  }, [dataRequest]);

  const charts = [chart1, chart2, chart3];

  return (
    <ChartDashboard
      title="Audience"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default AudienceStatistics;
