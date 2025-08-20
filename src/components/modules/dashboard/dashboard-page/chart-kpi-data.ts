export interface ChartKpiData {
  title: string;
  subtitle: string;
  value: string;
  change: string;
  color: "success" | "danger" | "warning";
  chartData: { month: string; value: number }[];
}

export const chartKpiData: ChartKpiData[] = [
  {
    title: "Nombre de vues",
    subtitle: "Total des vues ce mois",
    value: "12,847",
    change: "12.5%",
    color: "success",
    chartData: [
      { month: "Jan", value: 1200 },
      { month: "Feb", value: 1400 },
      { month: "Mar", value: 1100 },
      { month: "Apr", value: 1600 },
      { month: "May", value: 1800 },
      { month: "Jun", value: 2000 },
    ],
  },
  {
    title: "Économies d'eau",
    subtitle: "Litres économisés",
    value: "2,847L",
    change: "8.2%",
    color: "success",
    chartData: [
      { month: "Jan", value: 800 },
      { month: "Feb", value: 950 },
      { month: "Mar", value: 1100 },
      { month: "Apr", value: 1200 },
      { month: "May", value: 1350 },
      { month: "Jun", value: 1500 },
    ],
  },
  {
    title: "Économies financières",
    subtitle: "Euros économisés",
    value: "€847",
    change: "15.3%",
    color: "success",
    chartData: [
      { month: "Jan", value: 600 },
      { month: "Feb", value: 720 },
      { month: "Mar", value: 680 },
      { month: "Apr", value: 850 },
      { month: "May", value: 920 },
      { month: "Jun", value: 1050 },
    ],
  },
  {
    title: "Applications installées",
    subtitle: "Nouvelles installations",
    value: "156",
    change: "2.1%",
    color: "danger",
    chartData: [
      { month: "Jan", value: 25 },
      { month: "Feb", value: 30 },
      { month: "Mar", value: 28 },
      { month: "Apr", value: 35 },
      { month: "May", value: 32 },
      { month: "Jun", value: 29 },
    ],
  },
  {
    title: "Abonnés",
    subtitle: "Total des abonnés",
    value: "1,247",
    change: "5.7%",
    color: "success",
    chartData: [
      { month: "Jan", value: 1100 },
      { month: "Feb", value: 1150 },
      { month: "Mar", value: 1180 },
      { month: "Apr", value: 1220 },
      { month: "May", value: 1250 },
      { month: "Jun", value: 1280 },
    ],
  },
  {
    title: "Notifications envoyées",
    subtitle: "Messages envoyés",
    value: "8,947",
    change: "3.4%",
    color: "warning",
    chartData: [
      { month: "Jan", value: 1400 },
      { month: "Feb", value: 1500 },
      { month: "Mar", value: 1600 },
      { month: "Apr", value: 1700 },
      { month: "May", value: 1800 },
      { month: "Jun", value: 1900 },
    ],
  },
];
