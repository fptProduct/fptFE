import { useEffect, useState } from "react";

import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import type { Statistics } from "@/services/dashboard/types";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import {
  CommissionsStatisticsRequest,
  ReferralStatisticsRequest,
} from "@/services/user/types";
import { getLastThirtyDaysRange } from "@/utils/format-date-time";

import NavBar from "../_components/navbar";
import { getTrendColor } from "../dashboard-page";

import AudienceStatistics from "./audience-statistics";
import ChartAnalytic from "./chart-analytic";
import ChartKpi from "./chart-kpi";
import ExchangeStatistics from "./exchange-statistics";
import NotificationStatistics from "./notification-statistics";
import SavingsStatistics from "./savings-statistics";

const Statistics = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);

  const [referralStatistics, setReferralStatistics] = useState<Statistics>({
    total: 0,
    percentageChange: 0,
    trend: "NONE",
    data: [],
  });

  const [commissionsStatistics, setCommissionsStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  useEffect(() => {
    const { startAt, endAt } = getLastThirtyDaysRange();
    const fetchReferralStatistics = async () => {
      const dataRequest: ReferralStatisticsRequest = {
        startAt,
        endAt,
      };
      try {
        const res = await UserActions.ReferralStatistics(dataRequest);
        setReferralStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchCommissionsStatistics = async () => {
      const dataRequest: CommissionsStatisticsRequest = {
        startAt,
        endAt,
      };
      try {
        const res = await UserActions.CommissionsStatistics(dataRequest);
        setCommissionsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    if (!user.adminRole) {
      fetchReferralStatistics();
      fetchCommissionsStatistics();
    }
  }, []);
  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <p className="text-lg font-semibold">Statistique</p>
      </NavBar>

      <div className="px-3 pb-16 lg:pb-0">
        <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
          <AudienceStatistics />
          <SavingsStatistics />
          <NotificationStatistics />
          <ExchangeStatistics />
        </div>

        <div className="py-3">
          <h2 className="mb-2 text-lg font-semibold text-lavenderGray">
            Widgets
          </h2>
          <ChartAnalytic />
        </div>

        <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
          <ChartKpi
            title="Nombre de filleuls"
            subtitle="Total de filleuls"
            value={referralStatistics.total}
            change={referralStatistics.percentageChange}
            color={getTrendColor(referralStatistics.trend)}
            chartData={referralStatistics.data}
            index={0}
          />

          <ChartKpi
            title="Gains"
            subtitle="Total de gains"
            value={commissionsStatistics.total}
            change={commissionsStatistics.percentageChange}
            color={getTrendColor(commissionsStatistics.trend)}
            chartData={commissionsStatistics.data}
            index={1}
          />
        </div>
      </div>
    </>
  );
};

export default Statistics;
