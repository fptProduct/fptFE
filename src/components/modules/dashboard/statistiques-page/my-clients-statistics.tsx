import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { Trend } from "@/services/dashboard/types";
import { useMembershipStore } from "@/services/membership/stores";
import { StatisticsActions } from "@/services/statistics/actions";
import {
  PVCSubscriptionStatisticsRequest,
  TimeType,
} from "@/services/statistics/types";
import { UserActions } from "@/services/user/actions";
import {
  CommissionsStatisticsRequest,
  ReferralStatisticsRequest,
} from "@/services/user/types";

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

const MyClientsStatistics = () => {
  const handleError = useHandleError();
  const { tier } = useMembershipStore();

  const [dataRequest, setDataRequest] = useState<DataRequest>({
    startAt: undefined,
    endAt: undefined,
    timeType: "month",
    timeValue: "6",
  });

  const [commissionsEarnedChart, setCommissionsEarnedChart] =
    useState<StatItem>({
      name: "Commissions perçues",
      value: 0,
      suffix: "€",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  const [productSalesGlowaveChart, setProductSalesGlowaveChart] =
    useState<StatItem>({
      name: "Vente de produit (Pack GloWave)",
      value: 0,
      suffix: "pack glowave",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  const [productSalesPVCChart, setProductSalesPVCChart] = useState<StatItem>({
    name: "Vente de produit (Carte PVC)",
    value: 0,
    suffix: "cartes PVC",
    type: "number",
    change: 0,
    changeType: "neutral",
    dateType: "month",
    chartData: [],
  });

  const [numberOfCustomersChart, setNumberOfCustomersChart] =
    useState<StatItem>({
      name: "Nombre de client",
      value: 0,
      suffix: "clients",
      type: "number",
      change: 0,
      changeType: "neutral",
      dateType: "month",
      chartData: [],
    });

  useEffect(() => {
    const fetchCommissionsEarnedStatistics = async () => {
      const data: CommissionsStatisticsRequest = {
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await UserActions.CommissionsStatistics(data);
        setCommissionsEarnedChart((prev) => ({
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

    const fetchProductSalesGlowaveStatistics = async () => {
      const data: PVCSubscriptionStatisticsRequest = {
        commissionType: "SUBSCRIPTION",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.PVCSubscriptionStatistics(data);
        setProductSalesGlowaveChart((prev) => ({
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

    const fetchProductSalesPVCStatistics = async () => {
      const data: PVCSubscriptionStatisticsRequest = {
        commissionType: "PVC",
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await StatisticsActions.PVCSubscriptionStatistics(data);
        setProductSalesPVCChart((prev) => ({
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

    const fetchNumberOfCustomersStatistics = async () => {
      const data: ReferralStatisticsRequest = {
        startAt: dataRequest.startAt,
        endAt: dataRequest.endAt,
        timeType: dataRequest.timeType,
        timeValue: dataRequest.timeValue,
      };

      try {
        const res = await UserActions.ReferralStatistics(data);
        setNumberOfCustomersChart((prev) => ({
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

    fetchCommissionsEarnedStatistics();
    fetchProductSalesGlowaveStatistics();
    fetchProductSalesPVCStatistics();
    fetchNumberOfCustomersStatistics();
  }, [dataRequest, tier]);

  const charts = [
    commissionsEarnedChart,
    productSalesGlowaveChart,
    productSalesPVCChart,
    numberOfCustomersChart,
  ];

  return (
    <ChartDashboard
      title="Mes clients"
      charts={charts}
      setDataRequest={setDataRequest}
    />
  );
};

export default MyClientsStatistics;
