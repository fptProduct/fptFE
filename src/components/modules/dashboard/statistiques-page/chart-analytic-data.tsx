export interface MiniChartDataPoint {
  month: string;
  value: number;
}

export interface ChartRow {
  icon: string;
  title: string;
  subtitle: string;
  bounceRate: string;
  visits: string;
  changeType: "positive" | "negative" | "neutral";
  chartData: MiniChartDataPoint[];
}

export interface ChartAnalyticMeta {
  totalClicks: string;
  growthPercent: string;
  growthStatus: "positive" | "negative" | "neutral";
  subtitle: string;
  tableHeaders: string[];
}

export const chartAnalyticMeta: ChartAnalyticMeta = {
  totalClicks: "1,352",
  growthPercent: "12.5%",
  growthStatus: "positive",
  subtitle: "Total de clics",
  tableHeaders: [
    "List of widgets",
    "Types de widgets",
    "Nombre de clic par widget",
  ],
};

export const chartAnalyticRows: ChartRow[] = [
  {
    icon: "/assets/youtube-icon.svg",
    title: "Youtube",
    subtitle: "Community",
    bounceRate: "70%",
    visits: "12,350",
    changeType: "positive",
    chartData: [
      { month: "January", value: 159 },
      { month: "February", value: 269 },
      { month: "March", value: 286 },
      { month: "April", value: 312 },
      { month: "May", value: 287 },
      { month: "June", value: 249 },
      { month: "July", value: 275 },
      { month: "August", value: 293 },
      { month: "September", value: 305 },
      { month: "October", value: 289 },
      { month: "November", value: 266 },
      { month: "December", value: 278 },
    ],
  },
  {
    icon: "/assets/linkedin-icon.svg",
    title: "Linked In",
    subtitle: "Social Media",
    bounceRate: "60%",
    visits: "10,275",
    changeType: "negative",
    chartData: [
      { month: "January", value: 400 },
      { month: "February", value: 380 },
      { month: "March", value: 420 },
      { month: "April", value: 410 },
      { month: "May", value: 405 },
      { month: "June", value: 390 },
      { month: "July", value: 395 },
      { month: "August", value: 385 },
      { month: "September", value: 400 },
      { month: "October", value: 415 },
      { month: "November", value: 405 },
      { month: "December", value: 395 },
    ],
  },
  {
    icon: "/assets/tiktok-icon.svg",
    title: "Twitter",
    subtitle: "Social Media",
    bounceRate: "50%",
    visits: "20,348",
    changeType: "neutral",
    chartData: [
      { month: "January", value: 200 },
      { month: "February", value: 230 },
      { month: "March", value: 210 },
      { month: "April", value: 240 },
      { month: "May", value: 235 },
      { month: "June", value: 225 },
      { month: "July", value: 245 },
      { month: "August", value: 255 },
      { month: "September", value: 250 },
      { month: "October", value: 260 },
      { month: "November", value: 240 },
      { month: "December", value: 245 },
    ],
  },
  {
    icon: "/assets/email-icon.svg",
    title: "Twitter",
    subtitle: "Social Media",
    bounceRate: "50%",
    visits: "20,348",
    changeType: "positive",
    chartData: [
      { month: "January", value: 200 },
      { month: "February", value: 230 },
      { month: "March", value: 210 },
      { month: "April", value: 240 },
      { month: "May", value: 235 },
      { month: "June", value: 225 },
      { month: "July", value: 245 },
      { month: "August", value: 255 },
      { month: "September", value: 250 },
      { month: "October", value: 260 },
      { month: "November", value: 240 },
      { month: "December", value: 245 },
    ],
  },
];
