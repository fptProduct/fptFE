import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { StatisticsActions } from "@/services/statistics/actions";
import { AudienceRequest } from "@/services/statistics/types";
import { useUserStores } from "@/services/user/stores";

import { StatItem } from "./analytics-types";
import { DataRequest, getTrend } from "./audience-statistics";
import ChartDashboard from "./chart";

const ExchangeStatistics = () => {
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [exchangeChart, setExchangeChart] = useState<StatItem>({
    name: "Échange de coordonnées",
    value: 0,
    suffix: "échanges",
    type: "number",
    change: 0,
    changeType: "positive",
    dateType: "month",
    chartData: [],
  });

  useEffect(() => {
    const fetchExchangeStatistics = async () => {
      const data: AudienceRequest = {
        type: "EXCHANGE",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setExchangeChart({
          ...exchangeChart,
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
      fetchExchangeStatistics();
    }
  }, [dataRequest]);

  const charts = [exchangeChart];

  return (
    <ChartDashboard
      title="Échanges de coordonnées"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default ExchangeStatistics;
