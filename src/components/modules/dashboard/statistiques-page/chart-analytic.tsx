import { Icon } from "@iconify/react";

import AppIcon from "@/components/app/app-icon";
import ColGroup from "@/components/common/col-group";

import { cn } from "@/lib/utils";

import { chartAnalyticMeta, chartAnalyticRows } from "./chart-analytic-data";
import MiniLineChart from "./mini-line-analytic";

const tableHeaders = [
  "List of widgets",
  "Types de widgets",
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

const ChartAnalytic = () => {
  // const [widgetStatistics, setWidgetStatistics] = useState<WidgetStaticis>({
  //   _id: "",
  //   totalViews: 0,
  //   widgets: [
  //     {
  //       _id: "",
  //       icon: {
  //         name: "",
  //         image: "",
  //       },
  //       totalClicked: 0,
  //     },
  //   ],
  // });

  const growthIcon = getGrowthIcon(chartAnalyticMeta.growthStatus);

  return (
    <>
      <div className="rounded-xl border border-border bg-[#1d2530] p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-3">
            <h1 className="text-3xl font-bold text-white">
              {chartAnalyticMeta.totalClicks}
            </h1>
            <div
              className={cn(
                "flex items-center gap-1 rounded-3xl px-2 py-1",
                chartAnalyticMeta.growthStatus === "UP" && [
                  "text-[#17c964]",
                  "bg-[#17c96433]",
                ],
                chartAnalyticMeta.growthStatus === "DOWN" && [
                  "text-[#f54180]",
                  "bg-[#f3126033]",
                ],
                chartAnalyticMeta.growthStatus === "NONE" && [
                  "text-[#e4e4e7]",
                  "bg-[#3f3f4666]",
                ],
              )}
            >
              <Icon height={16} width={16} icon={growthIcon} />
              <span className="text-sm font-medium">
                {chartAnalyticMeta.growthPercent}
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {chartAnalyticMeta.subtitle}
          </p>
        </div>

        {/* Table */}
        <div className="h-[270px] overflow-x-auto scrollbar-hide">
          <table className="sticky top-0 z-10 w-[825px] bg-[#1d2530] text-left text-sm md:min-w-full">
            <ColGroup list={[222, 382, 382, 222]} />
            <thead>
              <tr className="border-b border-border [border-bottom:1px_dashed_#2f3846]">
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
                <th className="flex items-center justify-end bg-[#1d2530] pb-3 text-base font-semibold uppercase">
                  Chart
                </th>
              </tr>
            </thead>
          </table>

          <table className="w-[825px] text-left text-sm md:min-w-full">
            <ColGroup list={[222, 382, 382, 222]} />

            <tbody>
              {chartAnalyticRows.map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-border [border-bottom:1px_dashed_#2f3846] last:border-0"
                >
                  {/* Icon + Title */}
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <AppIcon src={row.icon} width={24} height={24} />
                      <div>
                        <div className="text-base font-semibold">
                          {row.title}
                        </div>
                        <div className="text-sm font-medium text-lavenderGray">
                          {row.subtitle}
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
                    {row.bounceRate}
                  </td>

                  {/* Visits */}
                  <td
                    className={cn(
                      "py-4 text-center text-sm font-medium text-lavenderGray",
                    )}
                  >
                    {row.visits}
                  </td>

                  {/* Chart */}
                  <td className="flex justify-end py-4">
                    <MiniLineChart
                      data={row.chartData}
                      changeType={row.changeType}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ChartAnalytic;
