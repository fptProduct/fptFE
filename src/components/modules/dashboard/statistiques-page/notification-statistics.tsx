import { useEffect, useState } from "react";

import { StatItem } from "./analytics-types";
import { DataRequest } from "./audience-statistics";
import ChartDashboard from "./chart";

const NotificationStatistics = () => {
  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  console.log(dataRequest);

  const [chart1, setChart1] = useState<StatItem>({
    name: "Notifications envoyées",
    value: 0,
    suffix: "envoyées",
    type: "number",
    change: 0,
    changeType: "positive",
    dateType: "day",
    chartData: [],
  });
  const [chart2, setChart2] = useState<StatItem>({
    name: "Notifications consultées",
    value: 0,
    suffix: "consultées",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [chart3, setChart3] = useState<StatItem>({
    name: "Taux de consultation",
    value: 0,
    suffix: "%",
    type: "percentage",
    change: 0,
    changeType: "negative",
    dateType: "hour",
    chartData: [],
  });

  useEffect(() => {
    setChart1({
      ...chart1,
      value: 10000,
      change: 12.8,
      chartData: [
        { date: "2025-09-20T17:08:00.000+00:00", value: 2000 },
        { date: "2025-09-21T14:30:00.000+00:00", value: 5000 },
        { date: "2025-09-22T09:15:00.000+00:00", value: 2000 },
        { date: "2025-09-23T11:45:00.000+00:00", value: 1000 },
      ],
    });

    setChart2({
      ...chart2,
      value: 12000,
      change: 12.8,
      chartData: [
        { date: "2025-09-20T17:08:00.000+00:00", value: 2000 },
        { date: "2025-09-21T14:30:00.000+00:00", value: 5000 },
        { date: "2025-09-22T09:15:00.000+00:00", value: 2000 },
        { date: "2025-09-23T11:45:00.000+00:00", value: 1000 },
      ],
    });

    setChart3({
      ...chart3,
      value: 10000,
      change: 12.8,
      chartData: [
        { date: "2025-09-20T17:08:00.000+00:00", value: 2000 },
        { date: "2025-09-21T14:30:00.000+00:00", value: 5000 },
        { date: "2025-09-22T09:15:00.000+00:00", value: 2000 },
        { date: "2025-09-23T11:45:00.000+00:00", value: 1000 },
      ],
    });
  }, []);

  const charts = [chart1, chart2, chart3];

  return (
    <ChartDashboard
      title="Notifications Push"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default NotificationStatistics;
