import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useDashboard } from "@/components/layouts/dashboard-layout";
import Button from "@/components/modules/dashboard/dashboard-page/components/button";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { DashboardActions } from "@/services/dashboard/actions";
import {
  GetStatisticsRequest,
  Statistics,
  Trend,
} from "@/services/dashboard/types";
import { toYearMonthDay } from "@/utils/format-date-time";

import NavBar from "../_components/navbar";
import ChartKpi from "../statistiques-page/chart-kpi";

const getTrendColor = (trend: Trend) => {
  switch (trend) {
    case "UP":
      return "success";
    case "DOWN":
      return "danger";
    default:
      return "warning";
  }
};

const getLastThirtyDaysRange = () => {
  const end = new Date();
  const start = new Date(end);
  start.setDate(end.getDate() - 29);
  return {
    startAt: toYearMonthDay(start.toISOString()),
    endAt: toYearMonthDay(end.toISOString()),
  } as const;
};

const DashboardPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const navigate = useNavigate();
  const handleError = useHandleError();

  const [viewsStatistics, setViewStatistics] = useState<Statistics>({
    total: 0,
    percentageChange: 0,
    trend: "NONE",
    data: [],
  });

  const [downloadStatistics, setDownloadStatistics] = useState<Statistics>({
    total: 0,
    percentageChange: 0,
    trend: "NONE",
    data: [],
  });

  const [followerStatistics, setFollowerStatistics] = useState<Statistics>({
    total: 0,
    percentageChange: 0,
    trend: "NONE",
    data: [],
  });

  const [notificationStatistics, setNotificationStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  const onCreateGlowave = () => {
    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=glowave`,
    );
  };

  const onCreateNotification = () => {
    navigate(
      `${RouteNames.Notifications}/${RouteNames.NotificationPush}?tab=notification`,
    );
  };

  const onOrderCard = () => {
    console.log("Commander une carte PVC");
  };

  const onSponsorship = () => {
    navigate(RouteNames.Sponsorship);
  };

  useEffect(() => {
    const { startAt, endAt } = getLastThirtyDaysRange();
    const fetchViewStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "VIEW",
        startAt,
        endAt,
      };
      try {
        const res = await DashboardActions.GetStatistics(dataRequest);
        setViewStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchDownloadStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "DOWNLOAD",
        startAt,
        endAt,
      };
      try {
        const res = await DashboardActions.GetStatistics(dataRequest);
        setDownloadStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchFollowerStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "FOLLOW",
        startAt,
        endAt,
      };
      try {
        const res = await DashboardActions.GetStatistics(dataRequest);
        setFollowerStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchNotificationStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "NOTIFICATION",
        startAt,
        endAt,
      };
      try {
        const res = await DashboardActions.GetStatistics(dataRequest);
        setNotificationStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    fetchViewStatistics();
    fetchDownloadStatistics();
    fetchFollowerStatistics();
    fetchNotificationStatistics();
  }, []);

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <p className="text-lg font-semibold">Dashboard</p>
      </NavBar>
      <div className="px-3 pb-16 pt-3 lg:pb-3">
        <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
          {/* Number of views */}
          <ChartKpi
            title="Nombre de vues"
            subtitle="Total des vues"
            value={viewsStatistics.total}
            change={viewsStatistics.percentageChange}
            color={getTrendColor(viewsStatistics.trend)}
            chartData={viewsStatistics.data}
            index={0}
          />

          {/* Water savings */}
          <ChartKpi
            title="Économies d'eau"
            subtitle="Litres économisés"
            value={130}
            change={233.33}
            color="warning"
            chartData={[
              { date: "2025-01-20", value: 180 },
              { date: "2025-01-21", value: 195 },
              { date: "2025-01-22", value: 210 },
              { date: "2025-01-23", value: 220 },
              { date: "2025-01-24", value: 235 },
              { date: "2025-01-25", value: 250 },
              { date: "2025-01-26", value: 247 },
            ]}
            index={1}
          />

          {/* Financial savings */}
          <ChartKpi
            title="Économies financières"
            subtitle="Euros économisés"
            value={130}
            change={233.33}
            color="warning"
            chartData={[
              { date: "2025-01-20", value: 180 },
              { date: "2025-01-21", value: 195 },
              { date: "2025-01-22", value: 210 },
              { date: "2025-01-23", value: 220 },
              { date: "2025-01-24", value: 235 },
              { date: "2025-01-25", value: 250 },
              { date: "2025-01-26", value: 247 },
            ]}
            index={2}
          />

          {/* Installed applications */}
          <ChartKpi
            title="Applications installées"
            subtitle="Total installations"
            value={downloadStatistics.total}
            change={downloadStatistics.percentageChange}
            color={getTrendColor(downloadStatistics.trend)}
            chartData={downloadStatistics.data}
            index={3}
          />

          {/* Subscribers */}
          <ChartKpi
            title="Abonnés"
            subtitle="Total des abonnés"
            value={followerStatistics.total}
            change={followerStatistics.percentageChange}
            color={getTrendColor(followerStatistics.trend)}
            chartData={followerStatistics.data}
            index={4}
          />

          {/* Notifications sent */}
          <ChartKpi
            title="Notifications envoyées"
            subtitle="Total messages envoyés"
            value={notificationStatistics.total}
            change={notificationStatistics.percentageChange}
            color={getTrendColor(notificationStatistics.trend)}
            chartData={notificationStatistics.data}
            index={5}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 px-3 pb-6 md:grid-cols-2 lg:grid-cols-4">
          <Button
            key="create-glowave"
            title="Créer une GloWave ou modèle"
            onClick={onCreateGlowave}
          />
          <Button
            key="create-notification"
            title="Créer une notification"
            onClick={onCreateNotification}
          />
          <Button
            key="order-card"
            title="Commander une carte PVC"
            onClick={onOrderCard}
          />
          <Button
            key="sponsorship"
            title="Parrainage"
            onClick={onSponsorship}
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
