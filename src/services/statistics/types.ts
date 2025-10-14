// audience

import { StatisticsType, Trend } from "../dashboard/types";

export type TimeType = "day" | "month" | "hour";
export type AudienceRequest = {
  type: StatisticsType;
  startAt?: string;
  endAt?: string;
  timeType?: TimeType;
  timeValue?: string;
};

export type AudienceResponse = {
  status: number;
  message: string;
  payload: {
    total: number;
    percentageChange: number;
    trend: Trend;
    timeType: TimeType;
    data: {
      date: string;
      value: number;
    }[];
  };
};
