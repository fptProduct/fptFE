import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { StatisticsActions } from "@/services/statistics/actions";
import { AudienceRequest } from "@/services/statistics/types";
import { useUserStores } from "@/services/user/stores";

import { StatItem } from "./analytics-types";
import { DataRequest, getTrend } from "./audience-statistics";
import ChartDashboard from "./chart";

const SavingsStatistics = () => {
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [waterSavingsChart, setWaterSavingsChart] = useState<StatItem>({
    name: "Économies d’eau",
    value: 0,
    suffix: "litres",
    type: "number",
    change: 0,
    changeType: "positive",
    dateType: "month",
    chartData: [],
  });

  const [financialSavingsChart, setFinancialSavingsChart] = useState<StatItem>({
    name: "Économies financières",
    value: 0,
    suffix: "€",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  useEffect(() => {
    const fetchWaterSavignsStatistics = async () => {
      const data: AudienceRequest = {
        type: "VIEW",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setWaterSavingsChart({
          ...waterSavingsChart,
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
    const fetchFinancialSavingsStatistics = async () => {
      const data: AudienceRequest = {
        type: "SHARE",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.AudienceStatistics(data);
        setFinancialSavingsChart({
          ...financialSavingsChart,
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
      fetchWaterSavignsStatistics();
      fetchFinancialSavingsStatistics();
    }
  }, [dataRequest]);

  const charts = [waterSavingsChart, financialSavingsChart];

  return (
    <ChartDashboard
      title="Économies"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default SavingsStatistics;
