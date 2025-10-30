import { Line, LineChart, ResponsiveContainer } from "recharts";

import { MiniChartDataPoint } from "./chart-analytic";

interface MiniLineChartProps {
  data: MiniChartDataPoint[];
  changeType: "positive" | "negative" | "neutral";
}

const MiniLineChart = ({ data, changeType }: MiniLineChartProps) => {
  const getStrokeColor = () => {
    switch (changeType) {
      case "positive":
        return "#4ade80";
      case "negative":
        return "#f87171";
      case "neutral":
        return "#e5e7eb";
      default:
        return "#e5e7eb";
    }
  };

  return (
    <div style={{ width: 100, height: 40 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={getStrokeColor()}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MiniLineChart;
