import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { DashboardActions } from "@/services/dashboard/actions";
import { AdminStatisticsRequest, Statistics } from "@/services/dashboard/types";
import { formatEuroIntl } from "@/utils/format-currency";
import { getLastThirtyDaysRange } from "@/utils/format-date-time";

import { getTrendColor } from "../dashboard-page";

import ChartAnalytic from "./chart-analytic";
import ChartKpi from "./chart-kpi";
import ImpactAndCommitmentStatistics from "./impact-and-commitment-statistics";
import UseAndDistributionStatistics from "./use-and-distribution-statistics";

const StatisticsAdmin = () => {
  const handleError = useHandleError();

  const [waterSavingsStatistics, setWaterSavingsStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  const [CAgeneratedStatistics, setCAgeneratedStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  useEffect(() => {
    const { startAt, endAt } = getLastThirtyDaysRange();

    const fetchCAgeneratedStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        startAt,
        endAt,
      };
      try {
        const res = await DashboardActions.CAGeneratedStatistics(dataRequest);
        setCAgeneratedStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchWaterSavingsStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        startAt,
        endAt,
        type: "VIEW",
      };
      try {
        const res = await DashboardActions.WaterSavingsStatistics(dataRequest);
        setWaterSavingsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    fetchCAgeneratedStatistics();
    fetchWaterSavingsStatistics();
  }, []);

  return (
    <>
      <div className="py-3">
        <UseAndDistributionStatistics />
      </div>

      <div className="card-border-2 card-border-5 rounded-[18px] p-3">
        <h2 className="mb-2 text-lg font-semibold text-lavenderGray">
          Clics par Widget (prédéfinis)
        </h2>
        <ChartAnalytic />
      </div>

      <div className="py-3">
        <ImpactAndCommitmentStatistics />
      </div>

      <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
        <ChartKpi
          title="Économies d'eau (en litre)"
          subtitle="Total d'eau économisée"
          value={waterSavingsStatistics.total.toLocaleString("fr-FR")}
          change={waterSavingsStatistics.percentageChange}
          color={getTrendColor(waterSavingsStatistics.trend)}
          chartData={waterSavingsStatistics.data}
          index={0}
        />

        <ChartKpi
          title="CA généré"
          subtitle="Total des revenus générés"
          value={`€${formatEuroIntl(CAgeneratedStatistics.total)}`}
          change={CAgeneratedStatistics.percentageChange}
          color={getTrendColor(CAgeneratedStatistics.trend)}
          chartData={CAgeneratedStatistics.data}
          index={1}
        />
      </div>
    </>
  );
};

export default StatisticsAdmin;
