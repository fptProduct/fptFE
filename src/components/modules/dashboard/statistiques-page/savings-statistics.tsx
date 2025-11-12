import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { useMembershipStore } from "@/services/membership/stores";
import { StatisticsActions } from "@/services/statistics/actions";
import { AudienceRequest } from "@/services/statistics/types";
import { useUserStores } from "@/services/user/stores";

import { StatItem } from "./analytics-types";
import { DataRequest, getTrend } from "./audience-statistics";
import ChartDashboard from "./chart";

const SavingsStatistics = () => {
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);
  const { tier } = useMembershipStore();

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [waterSavingsChart, setWaterSavingsChart] = useState<StatItem>({
    name: "Économies d'eau",
    value: 0,
    suffix: "litres",
    type: "number",
    change: 0,
    changeType: "neutral",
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
    const fetchWaterSavingsStatistics = async () => {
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

    if (!user.adminRole && tier !== "FREE") {
      fetchWaterSavingsStatistics();
      fetchFinancialSavingsStatistics();
    }
  }, [dataRequest]);

  const charts = [waterSavingsChart, financialSavingsChart];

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
        title="Économies"
        charts={charts}
        setDataRequest={setDataRequest}
      />
    </div>
  );
};

export default SavingsStatistics;
