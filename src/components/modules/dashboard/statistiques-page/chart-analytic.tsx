import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

import ColGroup from "@/components/common/col-group";
import CheckFree from "@/components/modules/dashboard/dashboard-page/check-free";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import SvgIcon from "@/services/app/svg-icons";
import { Trend } from "@/services/dashboard/types";
import { useMembershipStore } from "@/services/membership/stores";
import { StatisticsActions } from "@/services/statistics/actions";
import {
  WidgetOverview,
  WidgetOverviewRequest,
  WidgetStatistics,
  WidgetStatisticsRequest,
} from "@/services/statistics/types";
import { useUserStores } from "@/services/user/stores";
import { formatEuroIntl } from "@/utils/format-currency";
import { getLastThirtyDaysRange } from "@/utils/format-date-time";

import MiniLineChart from "./mini-line-analytic";

export interface MiniChartDataPoint {
  date: string;
  value: number;
}

const tableHeaders = [
  "Types de widgets",
  "% DE CLIC PAR WIDGET",
  "Nombre de clic par widget",
];

const getGrowthIcon = (status: string) => {
  switch (status) {
    case "UP":
      return "solar:arrow-right-up-linear";
    case "DOWN":
      return "solar:arrow-right-down-linear";
    default:
      return "solar:arrow-right-linear";
  }
};

const getTrend = (trend: Trend) => {
  switch (trend) {
    case "UP":
      return "positive";
    case "DOWN":
      return "negative";
    default:
      return "neutral";
  }
};

const ChartAnalytic = () => {
  const user = useUserStores((state) => state.user!);
  const handleError = useHandleError();
  const { startAt, endAt } = getLastThirtyDaysRange();
  const { tier } = useMembershipStore();

  const [widgetOverview, setWidgetOverview] = useState<WidgetOverview>({
    total: 0,
    percentageChange: 0,
    icons: [],
    trend: "NONE",
  });

  const [widgetStatsMap, setWidgetStatsMap] = useState<
    Record<string, WidgetStatistics>
  >({});

  useEffect(() => {
    const fetchWidgetOverview = async () => {
      const dataRequest: WidgetOverviewRequest = {
        icons: undefined,
        startAt,
        endAt,
        type: "icon",
      };
      try {
        const res = await StatisticsActions.WidgetOverview(dataRequest);
        setWidgetOverview(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchWidgetAdminOverview = async () => {
      const dataRequest: WidgetOverviewRequest = {
        icons: undefined,
        startAt,
        endAt,
        type: "icon",
      };
      try {
        const res = await StatisticsActions.WidgetAdminOverview(dataRequest);
        setWidgetOverview(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    if (!user.adminRole && tier === "PREMIUM") {
      fetchWidgetOverview();
      return;
    }

    if (user.adminRole) {
      fetchWidgetAdminOverview();
    }
  }, [user.adminRole, tier]);

  useEffect(() => {
    const fetchAllIconStatistics = async () => {
      const ids = widgetOverview.icons;
      if (!ids || ids.length === 0) return;

      const dataRequest: WidgetStatisticsRequest = {
        startAt,
        endAt,
      };

      try {
        const results = await Promise.all(
          ids.map(async (id) => {
            try {
              const res = await StatisticsActions.IconStatistics(
                id as string,
                dataRequest,
              );
              return [id as string, res.payload] as const;
            } catch (err) {
              handleError(err);
              return null;
            }
          }),
        );

        const map: Record<string, WidgetStatistics> = {};
        results.forEach((entry) => {
          if (entry) {
            const [id, stats] = entry;
            map[id] = stats;
          }
        });
        setWidgetStatsMap(map);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchAllIconAdminStatistics = async () => {
      const ids = widgetOverview.icons;
      if (!ids || ids.length === 0) return;

      const dataRequest: WidgetStatisticsRequest = {
        startAt,
        endAt,
      };

      try {
        const results = await Promise.all(
          ids.map(async (id) => {
            try {
              const res = await StatisticsActions.IconAdminStatistics(
                id as string,
                dataRequest,
              );
              return [id as string, res.payload] as const;
            } catch (err) {
              handleError(err);
              return null;
            }
          }),
        );

        const map: Record<string, WidgetStatistics> = {};
        results.forEach((entry) => {
          if (entry) {
            const [id, stats] = entry;
            map[id] = stats;
          }
        });
        setWidgetStatsMap(map);
      } catch (error) {
        handleError(error);
      }
    };

    if (tier === "PREMIUM" && !user.adminRole) {
      fetchAllIconStatistics();
      return;
    }

    if (user.adminRole) {
      fetchAllIconAdminStatistics();
    }
  }, [widgetOverview.icons, startAt, endAt, user.adminRole, tier]);

  return (
    <div className="relative z-10">
      {tier !== "PREMIUM" && !user.adminRole && (
        <CheckFree className="lg:text-base" />
      )}
      <div className="rounded-xl bg-transparent p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-3">
            <h1 className="text-3xl font-bold text-white">
              {widgetOverview.total}
            </h1>
            <div
              className={cn(
                "flex items-center gap-1 rounded-3xl px-2 py-1",
                widgetOverview.trend === "UP" && [
                  "text-[#17c964]",
                  "bg-[#17c96433]",
                ],
                widgetOverview.trend === "DOWN" && [
                  "text-[#f54180]",
                  "bg-[#f3126033]",
                ],
                widgetOverview.trend === "NONE" && [
                  "text-[#e4e4e7]",
                  "bg-[#3f3f4666]",
                ],
              )}
            >
              <Icon
                height={16}
                width={16}
                icon={getGrowthIcon(widgetOverview.trend)}
              />
              <span className="text-sm font-medium">
                {formatEuroIntl(widgetOverview.percentageChange)}%
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Total de clics</p>
        </div>

        {/* Table */}
        <div className="h-[270px] overflow-x-auto scrollbar-hide">
          <table
            className={cn(
              "sticky top-0 w-[825px] text-left text-sm md:min-w-full",
              (tier === "PREMIUM" || user.adminRole) && "z-10",
            )}
          >
            <ColGroup list={[222, 382, 382, 222]} />
            <thead>
              <tr className="filter-blur border-b border-border [border-bottom:1px_dashed_#2f3846]">
                {tableHeaders.map((header, index) => (
                  <th
                    key={index}
                    className={cn(
                      "pb-3 text-base font-semibold uppercase",
                      [1, 2].includes(index) && "text-center", // col 2 and 3 are centered
                    )}
                  >
                    {header}
                  </th>
                ))}
                <th className="flex items-center justify-end pb-3 text-base font-semibold uppercase">
                  Chart
                </th>
              </tr>
            </thead>
          </table>

          <table className="w-[825px] text-left text-sm md:min-w-full">
            <ColGroup list={[222, 382, 382, 222]} />

            <tbody>
              {widgetOverview.icons
                .map((id) => {
                  const widgetStatistics = widgetStatsMap[id];
                  const percentage =
                    (widgetOverview?.total || 0) > 0
                      ? ((widgetStatistics?.visit || 0) /
                          (widgetOverview.total || 0)) *
                        100
                      : 0;
                  return { id, widgetStatistics, percentage };
                })
                .sort((a, b) => b.percentage - a.percentage)
                .map(({ widgetStatistics }, index) => {
                  return (
                    <tr
                      key={index}
                      className="border-b border-border [border-bottom:1px_dashed_#2f3846] last:border-0"
                    >
                      {/* Icon + Title */}
                      <td className="py-4">
                        <div className="flex items-center gap-3 text-lavenderGray">
                          <SvgIcon
                            url={widgetStatistics?.icon.image || ""}
                            width="24"
                            height="24"
                          />
                          <div>
                            <div className="text-base font-semibold">
                              {widgetStatistics?.icon.name || ""}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Bounce Rate */}
                      <td
                        className={cn(
                          "py-4 text-center text-sm font-medium text-lavenderGray",
                        )}
                      >
                        {formatEuroIntl(
                          (widgetOverview?.total || 0) > 0
                            ? ((widgetStatistics?.visit || 0) /
                                (widgetOverview.total || 0)) *
                                100
                            : 0,
                        )}
                        %
                      </td>

                      {/* Visits */}
                      <td
                        className={cn(
                          "py-4 text-center text-sm font-medium text-lavenderGray",
                        )}
                      >
                        {widgetStatistics?.visit || 0}
                      </td>

                      {/* Chart */}
                      <td className="flex justify-end py-4">
                        <MiniLineChart
                          data={widgetStatistics?.data || []}
                          changeType={getTrend(
                            widgetStatistics?.trend || "NONE",
                          )}
                        />
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ChartAnalytic;
