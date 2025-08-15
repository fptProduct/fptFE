import { ChartBlock } from "./analytics-types";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const series = (values: number[]) =>
  months.map((m, i) => ({
    month: m,
    value: values[i] ?? values[values.length - 1],
  }));

export const chartsData: ChartBlock[] = [
  {
    title: "Audience",
    stats: [
      {
        name: "Nombre de vues",
        value: 147000,
        suffix: "vues",
        type: "number",
        change: "12.8%",
        changeType: "positive",
        chartData: series([
          98000, 125000, 89000, 156000, 112000, 167000, 138000, 178000, 129000,
          159000, 147000, 127000,
        ]),
      },
      {
        name: "Nombre de partages",
        value: 623000,
        suffix: "partages",
        type: "number",
        change: "-2.1%",
        changeType: "neutral",
        chartData: series([
          587000, 698000, 542000, 728000, 615000, 689000, 573000, 695000,
          589000, 652000, 623000, 523000,
        ]),
      },
      {
        name: "Applications installées",
        value: 2312000,
        suffix: "installations",
        type: "number",
        change: "-5.7%",
        changeType: "negative",
        chartData: series([
          2820000, 2380000, 2690000, 2145000, 2760000, 2280000, 2620000,
          2145000, 2470000, 2230000, 2312000, 2230000,
        ]),
      },
      {
        name: "Abonnés",
        value: 36.78,
        suffix: "%",
        type: "percentage",
        change: "2.4%",
        changeType: "positive",
        chartData: series([
          42.82, 35.95, 39.25, 34.58, 40.92, 35.15, 38.75, 33.95, 39.65, 35.85,
          36.78, 34.78,
        ]),
      },
    ],
  },
  {
    title: "Économies",
    stats: [
      {
        name: "Économies d’eau",
        value: 1200,
        suffix: "litres",
        type: "number",
        change: "5.4%",
        changeType: "positive",
        chartData: series([
          900, 1100, 1000, 1400, 1200, 1600, 1300, 1700, 1250, 1500, 1400, 1800,
        ]),
      },
      {
        name: "Économies financières",
        value: 3500,
        suffix: "€",
        type: "number",
        change: "1.2%",
        changeType: "positive",
        chartData: series([
          2200, 2600, 2400, 3000, 2800, 3200, 2900, 3600, 3100, 3400, 3300,
          3800,
        ]),
      },
    ],
  },
  {
    title: "Notifications Push",
    stats: [
      {
        name: "Notifications envoyées",
        value: 90000,
        suffix: "envoyées",
        type: "number",
        change: "3.0%",
        changeType: "positive",
        chartData: series([
          70000, 80000, 75000, 85000, 82000, 90000, 88000, 92000, 87000, 91000,
          90000, 93000,
        ]),
      },
      {
        name: "Notifications consultées",
        value: 75000,
        suffix: "consultées",
        type: "number",
        change: "-1.0%",
        changeType: "negative",
        chartData: series([
          60000, 72000, 68000, 74000, 70000, 76000, 73000, 78000, 72000, 76000,
          75000, 77000,
        ]),
      },
      {
        name: "Taux de consultation",
        value: 82.5,
        suffix: "%",
        type: "percentage",
        change: "0.5%",
        changeType: "positive",
        chartData: series([78, 80, 79, 81, 80, 82, 81, 83, 82, 83, 82.5, 84]),
      },
    ],
  },
  {
    title: "Échanges de coordonnées",
    stats: [
      {
        name: "Échange de coordonnées",
        value: 450,
        suffix: "échanges",
        type: "number",
        change: "2.0%",
        changeType: "positive",
        chartData: series([
          300, 340, 320, 360, 350, 400, 380, 420, 410, 430, 440, 460,
        ]),
      },
    ],
  },
];
