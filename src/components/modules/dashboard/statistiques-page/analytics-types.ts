export type MonthKey =
  | "Jan"
  | "Feb"
  | "Mar"
  | "Apr"
  | "May"
  | "Jun"
  | "Jul"
  | "Aug"
  | "Sep"
  | "Oct"
  | "Nov"
  | "Dec";

export type ChartData = { month: MonthKey; value: number };

export type ChangeType = "positive" | "negative" | "neutral";
export type ValueType = "number" | "percentage";

export type StatItem = {
  name: string;
  value: number;
  suffix?: string;
  type: ValueType;
  change?: string;
  changeType?: ChangeType;
  chartData: ChartData[];
};

export type ChartBlock = {
  title: string;
  stats: StatItem[];
};
