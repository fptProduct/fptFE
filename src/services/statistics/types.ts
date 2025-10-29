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

// widget statistics
export type WidgetStaticis = {
  _id: string;
  totalViews: number;
  widgets: {
    _id: string;
    icon: {
      name: string;
      image: string;
    };
    totalClicked: number;
  }[];
};

export type WidgetStatisticsResponse = {
  status: number;
  message: string;
  payload: WidgetStaticis[];
};
