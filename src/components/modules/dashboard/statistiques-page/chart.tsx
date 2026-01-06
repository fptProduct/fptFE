import React from "react";
import {
  // Button,
  Card,
  Chip,
  cn,
  // Dropdown,
  // DropdownItem,
  // DropdownMenu,
  // DropdownTrigger,
  Spacer,
  Tab,
  Tabs,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

import { formatEuroIntl } from "@/utils/format-currency";
import {
  getLastSevenDaysRange,
  getLastThirtyDaysRange,
} from "@/utils/format-date-time";

import { StatItem } from "./analytics-types";
import { DataRequest } from "./audience-statistics";

const formatValue = (value: number, type: "number" | "percentage") => {
  if (type === "number") {
    // if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + "M";
    // if (value >= 1_000) return (value / 1_000).toFixed(0) + "k";
    return formatEuroIntl(value);
  }
  return `${formatEuroIntl(value)}%`;
};

const formatXAxisLabel = (label: string, type?: "day" | "month" | "hour") => {
  const date = new Date(label);

  if (isNaN(date.getTime())) {
    return label;
  }

  switch (type) {
    case "day": {
      return date.toLocaleString("fr-FR", {
        day: "numeric",
        month: "numeric",
      });
    }

    case "month": {
      const monthShort = date.toLocaleString("fr-FR", {
        month: "short",
      });
      return (
        monthShort.charAt(0).toUpperCase() +
        monthShort.slice(1).replace(".", "")
      );
    }

    case "hour": {
      return date.toLocaleString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    }

    default: {
      const monthShort = date.toLocaleString("fr-FR", {
        month: "short",
      });
      return (
        monthShort.charAt(0).toUpperCase() +
        monthShort.slice(1).replace(".", "")
      );
    }
  }
};

const formatDateLabel = (label: string, type?: "day" | "month" | "hour") => {
  const date = new Date(label);

  if (isNaN(date.getTime())) {
    return label;
  }

  switch (type) {
    case "day": {
      const dayLong = date.toLocaleString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      const parts = dayLong.split(" ");
      if (parts.length >= 3) {
        parts[1] = parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
        return parts.join(" ");
      }
      return dayLong;
    }

    case "month": {
      const monthLong = date.toLocaleString("fr-FR", {
        month: "long",
        year: "numeric",
      });

      return monthLong.charAt(0).toUpperCase() + monthLong.slice(1);
    }

    case "hour": {
      return date.toLocaleString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    }

    default: {
      const monthLong = date.toLocaleString("fr-FR", {
        month: "long",
        year: "numeric",
      });

      return monthLong.charAt(0).toUpperCase() + monthLong.slice(1);
    }
  }
};

type ChartDashboardProps = {
  title: string;
  charts: StatItem[];
  setDataRequest: React.Dispatch<React.SetStateAction<DataRequest>>;
};

export default function ChartDashboard({
  title,
  charts,
  setDataRequest,
}: ChartDashboardProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [selectedTab, setSelectedTab] = React.useState("6-months");
  const gradientId = `colorGradient-${title.replace(/\s+/g, "-").toLowerCase()}`;

  const rangeThirtyDays = getLastThirtyDaysRange();
  const rangeSevenDays = getLastSevenDaysRange();

  const handleTabChange = (key: string) => {
    setSelectedTab(key);

    switch (key) {
      case "all-time": {
        setDataRequest({
          startAt: undefined,
          endAt: undefined,
          timeType: "month",
          timeValue: "24",
        });
        break;
      }
      case "6-months": {
        setDataRequest({
          startAt: undefined,
          endAt: undefined,
          timeType: "month",
          timeValue: "6",
        });
        break;
      }

      case "3-months": {
        setDataRequest({
          startAt: undefined,
          endAt: undefined,
          timeType: "month",
          timeValue: "3",
        });
        break;
      }

      case "30-days": {
        setDataRequest({
          startAt: rangeThirtyDays.startAt,
          endAt: rangeThirtyDays.endAt,
          timeType: "day",
          timeValue: undefined,
        });
        break;
      }
      case "7-days": {
        setDataRequest({
          startAt: rangeSevenDays.startAt,
          endAt: rangeSevenDays.endAt,
          timeType: "day",
          timeValue: undefined,
        });
        break;
      }
      case "24-hours": {
        setDataRequest({
          startAt: undefined,
          endAt: undefined,
          timeType: "hour",
          timeValue: "24",
        });
        break;
      }

      default: {
        setDataRequest({
          startAt: undefined,
          endAt: undefined,
          timeType: "month",
          timeValue: "6",
        });
        break;
      }
    }
  };

  if (!charts?.length) {
    return (
      <Card className="p-6">
        <div className="text-default-500 text-small">No data</div>
      </Card>
    );
  }

  const active = charts[activeIndex];
  const color =
    active.changeType === "positive"
      ? "success"
      : active.changeType === "negative"
        ? "danger"
        : "default";

  return (
    <Card
      as="dl"
      className="card-border-2 card-border-5 min-h-[556px] rounded-[18px] border border-transparent dark:border-default-100"
    >
      <section className="flex flex-col flex-nowrap">
        <div className="flex min-h-[250px] flex-col justify-between gap-y-2 p-6">
          <div className="flex flex-col gap-y-2">
            <dt className="font-medium text-foreground text-medium">{title}</dt>
            <Spacer y={2} />
            <Tabs
              size="sm"
              selectedKey={selectedTab}
              onSelectionChange={(key) => handleTabChange(key as string)}
            >
              <Tab key="all-time" title="Tout" />
              <Tab key="6-months" title="6 Mois" />
              <Tab key="3-months" title="3 Mois" />
              <Tab key="30-days" title="30 Jours" />
              <Tab key="7-days" title="7 Jours" />
              <Tab key="24-hours" title="24 Heures" />
            </Tabs>

            <div className="mt-2 flex w-full items-center">
              <div className="custom-scrollbar-2 -my-3 flex items-center gap-x-3 overflow-x-auto py-3">
                {charts.map((chart, index) => (
                  <button
                    key={`${chart.name}-${index}`}
                    className={cn(
                      "flex w-full flex-col gap-2 rounded-medium p-3 transition-colors",
                      { "bg-default-100": activeIndex === index },
                      chart.name === "Taux de consultation" &&
                        "pointer-events-none",
                    )}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span
                      className={cn(
                        "w-max text-sm font-medium text-default-500 transition-colors",
                        { "text-primary": activeIndex === index },
                      )}
                    >
                      {chart.name}
                    </span>
                    <div className="flex items-center gap-x-3">
                      <span className="text-3xl font-bold text-foreground">
                        {formatValue(chart.value, chart.type || "number")}
                      </span>
                      {chart.name !== "Taux de consultation" && (
                        <Chip
                          classNames={{ content: "font-medium" }}
                          color={
                            chart.changeType === "positive"
                              ? "success"
                              : chart.changeType === "negative"
                                ? "danger"
                                : "default"
                          }
                          radius="sm"
                          size="sm"
                          startContent={
                            chart.changeType === "positive" ? (
                              <Icon
                                height={16}
                                width={16}
                                icon="solar:arrow-right-up-linear"
                              />
                            ) : chart.changeType === "negative" ? (
                              <Icon
                                height={16}
                                width={16}
                                icon="solar:arrow-right-down-linear"
                              />
                            ) : (
                              <Icon
                                height={16}
                                width={16}
                                icon="solar:arrow-right-linear"
                              />
                            )
                          }
                          variant="flat"
                        >
                          <span>{formatEuroIntl(chart.change || 0)}%</span>
                        </Chip>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <ResponsiveContainer
          className="[&_.recharts-surface]:outline-hidden min-h-[300px]"
          height="100%"
          width="100%"
        >
          <AreaChart
            data={active.chartData}
            height={300}
            width={500}
            margin={{ left: 20, right: 20 }}
            style={{ height: "105%", maxHeight: "312px" }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="10%"
                  stopColor={`hsl(var(--heroui-${color}-500))`}
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor={`hsl(var(--heroui-${color}-100))`}
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              horizontalCoordinatesGenerator={() => [200, 150, 100, 50]}
              stroke="hsl(var(--heroui-default-200))"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              axisLine={false}
              dataKey="date"
              tickLine={false}
              tickFormatter={(value) =>
                formatXAxisLabel(value, active.dateType)
              }
              style={{
                fontSize: "var(--heroui-font-size-tiny)",
              }}
            />

            <Tooltip
              cursor={{ strokeWidth: 0 }}
              content={({ label, payload }) => (
                <div className="flex h-auto min-w-[120px] items-center gap-x-2 rounded-medium bg-foreground p-2 shadow-small text-tiny">
                  <div className="flex w-full flex-col gap-y-0">
                    {payload?.map((p, idx) => (
                      <div
                        key={`${idx}-${p.name}`}
                        className="flex w-full items-center gap-x-2"
                      >
                        <div className="flex w-full items-center gap-x-1 text-background text-small">
                          <span>
                            {formatValue(
                              p.value as number,
                              active.type || "number",
                            )}
                          </span>
                          {active.suffix ? (
                            <span>
                              {active.suffix}
                              {(p.value as number) > 1 && active.suffix !== "€"
                                ? "s"
                                : ""}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    ))}
                    <span className="font-medium text-foreground-400 text-small">
                      {formatDateLabel(label, active.dateType)}
                    </span>
                  </div>
                </div>
              )}
            />

            <Area
              dataKey="value"
              type="monotone"
              stroke={`hsl(var(--heroui-${color}))`}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              animationDuration={1000}
              animationEasing="ease"
              activeDot={{
                stroke: `hsl(var(--heroui-${color}))`,
                strokeWidth: 2,
                fill: "hsl(var(--heroui-background))",
                r: 5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* <Dropdown
          classNames={{ content: "min-w-[120px]" }}
          placement="bottom-end"
        >
          <DropdownTrigger>
            <Button
              isIconOnly
              className="absolute right-2 top-2 w-auto rounded-full"
              size="sm"
              variant="light"
            >
              <Icon height={16} width={16} icon="solar:menu-dots-bold" />
            </Button>
          </DropdownTrigger>
          <DropdownMenu variant="flat" itemClasses={{ title: "text-tiny" }}>
            <DropdownItem key="view-details">View Details</DropdownItem>
            <DropdownItem key="export-data">Export Data</DropdownItem>
            <DropdownItem key="set-alert">Set Alert</DropdownItem>
          </DropdownMenu>
        </Dropdown> */}
      </section>
    </Card>
  );
}
