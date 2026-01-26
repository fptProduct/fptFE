// import { useEffect, useState } from "react";

// import useHandleError from "@/hooks/use-handle-error";
// import type { Statistics } from "@/services/dashboard/types";
// import { UserActions } from "@/services/user/actions";
// import {
//   CommissionsStatisticsRequest,
//   ReferralStatisticsRequest,
// } from "@/services/user/types";
// import { formatEuroIntl } from "@/utils/format-currency";
// import { getCurrentDate } from "@/utils/format-date-time";

// import { getTrendColor } from "../dashboard-page";
import AudienceStatistics from "./audience-statistics";
import ChartAnalytic from "./chart-analytic";
// import ChartKpi from "./chart-kpi";
import ExchangeStatistics from "./exchange-statistics";
import NotificationStatistics from "./notification-statistics";
import SavingsStatistics from "./savings-statistics";

const StatisticsClient = () => {
  // const handleError = useHandleError();

  // const [referralStatistics, setReferralStatistics] = useState<Statistics>({
  //   total: 0,
  //   percentageChange: 0,
  //   trend: "NONE",
  //   data: [],
  // });

  // const [commissionsStatistics, setCommissionsStatistics] =
  //   useState<Statistics>({
  //     total: 0,
  //     percentageChange: 0,
  //     trend: "NONE",
  //     data: [],
  //   });

  // useEffect(() => {
  //   const fetchReferralStatistics = async () => {
  //     const dataRequest: ReferralStatisticsRequest = {
  //       startAt: "2026-01-01",
  //       endAt: getCurrentDate(),
  //       timeType: "day",
  //       all: "true",
  //     };
  //     try {
  //       const res = await UserActions.ReferralStatistics(dataRequest);
  //       setReferralStatistics(res.payload);
  //     } catch (error) {
  //       handleError(error);
  //     }
  //   };

  //   const fetchCommissionsStatistics = async () => {
  //     const dataRequest: CommissionsStatisticsRequest = {
  //       startAt: "2026-01-01",
  //       endAt: getCurrentDate(),
  //       timeType: "day",
  //       all: "true",
  //     };
  //     try {
  //       const res = await UserActions.CommissionsStatistics(dataRequest);
  //       setCommissionsStatistics(res.payload);
  //     } catch (error) {
  //       handleError(error);
  //     }
  //   };

  //   fetchReferralStatistics();
  //   fetchCommissionsStatistics();
  // }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
        <AudienceStatistics />
        <SavingsStatistics />
        <NotificationStatistics />
        <ExchangeStatistics />
      </div>

      <div className="card-border-2 card-border-5 mb-3 rounded-[18px] p-3">
        <h2 className="mb-2 text-lg font-semibold text-lavenderGray">
          Widgets
        </h2>
        <ChartAnalytic />
      </div>

      {/* <div className="card-border-2 card-border-5 mb-3 rounded-[18px] p-3">
        <p className="mb-2 text-lg font-semibold text-lavenderGray">
          Parrainage
        </p>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ChartKpi
            title="Nombre de filleuls"
            subtitle="Total de filleuls"
            value={referralStatistics.total.toLocaleString("fr-FR")}
            change={referralStatistics.percentageChange}
            color={getTrendColor(referralStatistics.trend)}
            chartData={referralStatistics.data}
            index={0}
          />

          <ChartKpi
            title="Gains"
            subtitle="Total de gains"
            value={`€${formatEuroIntl(commissionsStatistics.total)}`}
            change={commissionsStatistics.percentageChange}
            color={getTrendColor(commissionsStatistics.trend)}
            chartData={commissionsStatistics.data}
            index={1}
          />
        </div>
      </div> */}
    </>
  );
};

export default StatisticsClient;
