import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import Button from "@/components/modules/dashboard/dashboard-page/components/button";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { DashboardActions } from "@/services/dashboard/actions";
import { GetStatisticsRequest, Statistics } from "@/services/dashboard/types";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";
import { getCurrentDate } from "@/utils/format-date-time";

import ChartKpi from "../statistiques-page/chart-kpi";

import CheckFree from "./check-free";
import { getTrendColor } from ".";

const DashboardClient = () => {
  const navigate = useNavigate();
  const handleError = useHandleError();
  const { tier } = useMembershipStore();
  const user = useUserStores((state) => state.user!);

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

  const [prospectsStatistics, setProspectsStatistics] = useState<Statistics>({
    total: 0,
    percentageChange: 0,
    trend: "NONE",
    data: [],
  });

  const [, /*downloadStatistics */ setDownloadStatistics] =
    useState<Statistics>({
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

  // const onSponsorship = () => {
  //   navigate(RouteNames.Sponsorship);
  // };

  const onMyClients = () => {
    navigate(RouteNames.MesClients);
  };

  useEffect(() => {
    const fetchViewStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "VIEW",
        startAt: "2026-01-01",
        endAt: getCurrentDate(),
        all: "true",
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
        startAt: "2026-01-01",
        endAt: getCurrentDate(),
        all: "true",
      };
      try {
        const res = await DashboardActions.GetStatistics(dataRequest);
        setWaterSavingsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchProspectsStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "EXCHANGE",
        startAt: "2026-01-01",
        endAt: getCurrentDate(),
        all: "true",
      };
      try {
        const res = await DashboardActions.GetStatistics(dataRequest);
        setProspectsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchDownloadStatistics = async () => {
      const dataRequest: GetStatisticsRequest = {
        type: "DOWNLOAD",
        startAt: "2026-01-01",
        endAt: getCurrentDate(),
        all: "true",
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
        startAt: "2026-01-01",
        endAt: getCurrentDate(),
        all: "true",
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
        startAt: "2026-01-01",
        endAt: getCurrentDate(),
        all: "true",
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
      fetchProspectsStatistics();
    }
  }, [tier]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
        {/* Number of views */}
        <div className="relative">
          {tier === "FREE" && <CheckFree />}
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
          {tier === "FREE" && <CheckFree />}
          <ChartKpi
            title="Économies d'eau (en litre)"
            subtitle="Total d'eau économisée"
            value={waterSavingsStatistics.total.toLocaleString("fr-FR")}
            change={waterSavingsStatistics.percentageChange}
            color={getTrendColor(waterSavingsStatistics.trend)}
            chartData={waterSavingsStatistics.data}
            index={1}
          />
        </div>

        {/* Number of prospects */}
        <div className="relative">
          {tier === "FREE" && <CheckFree />}
          <ChartKpi
            title="Prospects récupérés"
            subtitle="Total de prospects"
            value={prospectsStatistics.total.toLocaleString("fr-FR")}
            change={prospectsStatistics.percentageChange}
            color={getTrendColor(prospectsStatistics.trend)}
            chartData={prospectsStatistics.data}
            index={2}
          />
        </div>

        {/* Hidden: app download count UI
        <div className="relative">
          {tier === "FREE" && <CheckFree />}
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
        */}

        {/* Subscribers */}
        <div className="relative">
          {tier === "FREE" && <CheckFree />}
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
          {tier === "FREE" && <CheckFree />}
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

      <div
        className={cn(
          "grid grid-cols-1 gap-4 px-3 pb-6 md:grid-cols-2 xl:grid-cols-2",
          user.userType === "C" ? "2xl:grid-cols-3" : "2xl:grid-cols-4",
        )}
      >
        <Button
          key="create-glowave"
          title="Créer votre application"
          img="assets/iphone-create-glowave-icon.svg"
          buttonClick="Créer votre application"
          onClick={onCreateGlowave}
        />
        <Button
          key="create-notification"
          title="Envoyer une notification"
          img="assets/iphone-create-notification-icon.svg"
          buttonClick="Créer une notification"
          onClick={onCreateNotification}
        />
        <Button
          key="order-card"
          title="Ajouter une carte PVC à votre GloWave Profile"
          img="/assets/cart-cteate-pvc-icon.svg"
          buttonClick="Commander une carte"
          onClick={onOrderCard}
        />
        {user.userType === "C" ? (
          // <Button
          //   key="sponsorship"
          //   title="Récolter de l’argent avec le parrainage"
          //   img="assets/parrainage-icon.svg"
          //   buttonClick="Je veux parrainer"
          //   onClick={onSponsorship}
          // />
          <></>
        ) : (
          <Button
            key="myClients"
            title="Lien d'affiliation"
            img="assets/parrainage-icon.svg"
            buttonClick="Lien d'affiliation"
            onClick={onMyClients}
          />
        )}
      </div>
    </>
  );
};

export default DashboardClient;
