import { TimeType } from "../statistics/types";

export type StatisticsType =
  | "VIEW"
  | "DOWNLOAD"
  | "SHARE"
  | "EXCHANGE"
  | "FOLLOW"
  | "NOTIFICATION"
  | "READ_NOTIFICATION"
  | "PUBLISHED";

export type Trend = "UP" | "DOWN" | "NONE";
export type GetStatisticsRequest = {
  type: StatisticsType;
  startAt?: string;
  endAt?: string;
  timeType?: TimeType;
  timeValue?: string;
  all?: "true" | "false";
};

export type Statistics = {
  total: number;
  percentageChange: number;
  trend: Trend;
  timeType?: TimeType;
  data: {
    date: string;
    value: number;
  }[];
};

export type GetStatisticsResponse = {
  status: number;
  message: string;
  payload: Statistics;
};

// dashboard admin
export type AdminStatisticsRequest = {
  timeType?: TimeType;
  startAt?: string;
  endAt?: string;
  timeValue?: string;
  type?: StatisticsType;
  all?: "true" | "false";
};

export type WidgetStatistics = {
  _id: string;
  icon: {
    name: string;
    image: string;
  };
  percentageChange: number;
  visit: number;
  totalViews: number;
  trend: Trend;
  data: {
    date: string;
    value: number;
  }[];
};
