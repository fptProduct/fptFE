export type StatisticsType =
  | "VIEW"
  | "DOWNLOAD"
  | "SHARE"
  | "EXCHANGE"
  | "FOLLOW"
  | "NOTIFICATION";

export type Trend = "UP" | "DOWN" | "NONE";
export type GetStatisticsRequest = {
  type: StatisticsType;
  startAt: string;
  endAt: string;
};

export type Statistics = {
  total: number;
  percentageChange: number;
  trend: Trend;
  data: {
    date: string;
    value: number;
  }[];
};

export type GetStatisticsResponse = {
  status: boolean;
  message: string;
  payload: Statistics;
};
