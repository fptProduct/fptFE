import { useEffect, useState } from "react";

import { StatItem } from "./analytics-types";
import { DataRequest } from "./audience-statistics";
import ChartDashboard from "./chart";

const ExchangeStatistics = () => {
  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  console.log(dataRequest);

  const [chart1, setChart1] = useState<StatItem>({
    name: "Échange de coordonnées",
    value: 0,
    suffix: "échanges",
    type: "number",
    change: 0,
    changeType: "positive",
    dateType: "day",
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
  }, []);

  const charts = [chart1];

  return (
    <ChartDashboard
      title="Échanges de coordonnées"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default ExchangeStatistics;
