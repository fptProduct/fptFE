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

// widget overview
export type WidgetOverviewRequest = {
  icons?: string;
  startAt: string;
  endAt: string;
};

export type WidgetOverview = {
  total: number;
  percentageChange: number;
  trend: Trend;
  widgets: string[];
};

export type WidgetOverviewResponse = {
  status: number;
  message: string;
  payload: WidgetOverview;
};

// widget statistics detail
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

export type WidgetStatisticsRequest = {
  startAt: string;
  endAt: string;
};

export type WidgetStatisticsResponse = {
  status: number;
  message: string;
  payload: WidgetStatistics;
};
