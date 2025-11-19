export type ChartData = { date: string; value: number };

export type ChangeType = "positive" | "negative" | "neutral";
export type ValueType = "number" | "percentage";

export type StatItem = {
  name: string;
  value: number;
  suffix?: string;
  type: ValueType;
  change?: number;
  changeType?: ChangeType;
  chartData?: ChartData[];
  dateType?: "day" | "month" | "hour";
};
