import { useEffect, useState } from "react";

// import useHandleError from "@/hooks/use-handle-error";
import { Trend } from "@/services/dashboard/types";
import { useMembershipStore } from "@/services/membership/stores";
// import { StatisticsActions } from "@/services/statistics/actions";
import { TimeType } from "@/services/statistics/types";

import CheckFree from "../dashboard-page/check-free";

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
  // const handleError = useHandleError();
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

  const [productSalesChart, setProductSalesChart] = useState<StatItem>({
    name: "Vente de produit (Pack GloWave, Carte PVC)",
    value: 0,
    suffix: "€",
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
    // const fetchCommissionsEarnedStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "VIEW",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setCommissionsEarnedChart((prev) => ({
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

    // const fetchProductSalesStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "SHARE",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setProductSalesChart((prev) => ({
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

    // const fetchNumberOfCustomersStatistics = async () => {
    //   const data: AudienceRequest = {
    //     type: "DOWNLOAD",
    //     startAt: dataRequest.startAt,
    //     endAt: dataRequest.endAt,
    //     timeType: dataRequest.timeType,
    //     timeValue: dataRequest.timeValue,
    //   };

    //   try {
    //     const res = await StatisticsActions.AudienceStatistics(data);
    //     setNumberOfCustomersChart((prev) => ({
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
      // fetchCommissionsEarnedStatistics();
      //fetchProductSalesStatistics();
      // fetchNumberOfCustomersStatistics();

      setCommissionsEarnedChart((prev) => ({
        ...prev,
        value: 0,
        change: 0,
        changeType: "neutral",
        dateType: "month",
        chartData: [],
      }));

      setProductSalesChart((prev) => ({
        ...prev,
        value: 0,
        change: 0,
        changeType: "neutral",
        dateType: "month",
        chartData: [],
      }));

      setNumberOfCustomersChart((prev) => ({
        ...prev,
        value: 0,
        change: 0,
        changeType: "neutral",
        dateType: "month",
        chartData: [],
      }));
    }
  }, [dataRequest, tier]);

  const charts = [
    commissionsEarnedChart,
    productSalesChart,
    numberOfCustomersChart,
  ];

  return (
    <div className="relative">
      {tier === "FREE" && <CheckFree className="lg:text-base" />}
      <ChartDashboard
        title="Mes clients"
        charts={charts}
        setDataRequest={setDataRequest}
      />
    </div>
  );
};

export default MyClientsStatistics;
