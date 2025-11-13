import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import Button from "@/components/modules/dashboard/dashboard-page/components/button";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { DashboardActions } from "@/services/dashboard/actions";
import { GetStatisticsRequest, Statistics } from "@/services/dashboard/types";
import { useMembershipStore } from "@/services/membership/stores";
import { getLastThirtyDaysRange } from "@/utils/format-date-time";

import ChartKpi from "../statistiques-page/chart-kpi";

import { getTrendColor } from ".";

const DashboardClient = () => {
  const navigate = useNavigate();
  const handleError = useHandleError();
  const { tier } = useMembershipStore();

  const [viewsStatistics, setViewStatistics] = useState<Statistics>({
    total: 0,
    percentageChange: 0,
    trend: "NONE",
    data: [],
  });

  const [waterSavingsStatistics, setWaterSavingsStatistics] =
    useState<Statistics>({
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
    navigate(RouteNames.Shop);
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

    const fetchWaterSavingStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "VIEW",
        startAt,
        endAt,
      };
      try {
        const res = await DashboardActions.GetStatistics(dataRequest);
        setWaterSavingsStatistics(res.payload);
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

    if (tier !== null && tier !== "FREE") {
      fetchViewStatistics();
      fetchDownloadStatistics();
      fetchFollowerStatistics();
      fetchNotificationStatistics();
      fetchWaterSavingStatistics();
    }
  }, [tier]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
        {/* Number of views */}
        <div className="relative">
          {tier === "FREE" && (
            <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center">
              Votre forfait Free ne permet pas d'utiliser cette statistique.
              Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette
              fonctionnalité.
            </div>
          )}
          <ChartKpi
            title="Nombre de vues"
            subtitle="Total des vues"
            value={viewsStatistics.total.toLocaleString("fr-FR")}
            change={viewsStatistics.percentageChange}
            color={getTrendColor(viewsStatistics.trend)}
            chartData={viewsStatistics.data}
            index={0}
          />
        </div>

        {/* Water savings */}
        <div className="relative">
          {tier === "FREE" && (
            <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center">
              Votre forfait Free ne permet pas d'utiliser cette statistique.
              Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette
              fonctionnalité.
            </div>
          )}
          <ChartKpi
            title="Économies d'eau"
            subtitle="Total d'eau économisée"
            value={waterSavingsStatistics.total.toLocaleString("fr-FR")}
            change={waterSavingsStatistics.percentageChange}
            color={getTrendColor(waterSavingsStatistics.trend)}
            chartData={waterSavingsStatistics.data}
            index={1}
          />
        </div>

        {/* Financial savings */}
        <div className="relative">
          {tier === "FREE" && (
            <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center">
              Votre forfait Free ne permet pas d'utiliser cette statistique.
              Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette
              fonctionnalité.
            </div>
          )}
          <ChartKpi
            title="Économies financières"
            subtitle="Total économisé"
            value={"0"}
            change={0}
            color="default"
            chartData={[]}
            index={2}
          />
        </div>

        {/* Installed applications */}
        <div className="relative">
          {tier === "FREE" && (
            <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center">
              Votre forfait Free ne permet pas d'utiliser cette statistique.
              Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette
              fonctionnalité.
            </div>
          )}
          <ChartKpi
            title="Applications installées"
            subtitle="Total installations"
            value={downloadStatistics.total.toLocaleString("fr-FR")}
            change={downloadStatistics.percentageChange}
            color={getTrendColor(downloadStatistics.trend)}
            chartData={downloadStatistics.data}
            index={3}
          />
        </div>

        {/* Subscribers */}
        <div className="relative">
          {tier === "FREE" && (
            <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center">
              Votre forfait Free ne permet pas d'utiliser cette statistique.
              Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette
              fonctionnalité.
            </div>
          )}
          <ChartKpi
            title="Abonnés"
            subtitle="Total des abonnés"
            value={followerStatistics.total.toLocaleString("fr-FR")}
            change={followerStatistics.percentageChange}
            color={getTrendColor(followerStatistics.trend)}
            chartData={followerStatistics.data}
            index={4}
          />
        </div>

        {/* Notifications sent */}
        <div className="relative">
          {tier === "FREE" && (
            <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center">
              Votre forfait Free ne permet pas d'utiliser cette statistique.
              Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette
              fonctionnalité.
            </div>
          )}
          <ChartKpi
            title="Notifications envoyées"
            subtitle="Total messages envoyés"
            value={notificationStatistics.total.toLocaleString("fr-FR")}
            change={notificationStatistics.percentageChange}
            color={getTrendColor(notificationStatistics.trend)}
            chartData={notificationStatistics.data}
            index={5}
          />
        </div>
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
        <Button key="sponsorship" title="Parrainage" onClick={onSponsorship} />
      </div>
    </>
  );
};

export default DashboardClient;
