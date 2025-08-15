import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts";

import { cn } from "@/lib/utils";

type Props = {
  chartData: { month: string; value: number }[];
  color: string;
  index: number;
};

const MiniLineKpi = ({ chartData, color, index }: Props) => {
  return (
    <ResponsiveContainer className="[&_.recharts-surface]:outline-hidden">
      <AreaChart
        accessibilityLayer
        className="translate-y-1 scale-105"
        data={chartData}
      >
        <defs>
          <linearGradient id={"colorUv" + index} x1="0" x2="0" y1="0" y2="1">
            <stop
              offset="10%"
              stopColor={cn({
                "hsl(var(--heroui-success))": color === "success",
                "hsl(var(--heroui-primary))": color === "primary",
                "hsl(var(--heroui-secondary))": color === "secondary",
                "hsl(var(--heroui-warning))": color === "warning",
                "hsl(var(--heroui-danger))": color === "danger",
                "hsl(var(--heroui-foreground))": color === "default",
              })}
              stopOpacity={0.3}
            />
            <stop
              offset="100%"
              stopColor={cn({
                "hsl(var(--heroui-success))": color === "success",
                "hsl(var(--heroui-primary))": color === "primary",
                "hsl(var(--heroui-secondary))": color === "secondary",
                "hsl(var(--heroui-warning))": color === "warning",
                "hsl(var(--heroui-danger))": color === "danger",
                "hsl(var(--heroui-foreground))": color === "default",
              })}
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>

        <YAxis
          domain={[Math.min(...chartData.map((d) => d.value)), "auto"]}
          hide
        />

        <Area
          dataKey="value"
          fill={`url(#colorUv${index})`}
          stroke={cn({
            "hsl(var(--heroui-success))": color === "success",
            "hsl(var(--heroui-primary))": color === "primary",
            "hsl(var(--heroui-secondary))": color === "secondary",
            "hsl(var(--heroui-warning))": color === "warning",
            "hsl(var(--heroui-danger))": color === "danger",
            "hsl(var(--heroui-foreground))": color === "default",
          })}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default MiniLineKpi;
