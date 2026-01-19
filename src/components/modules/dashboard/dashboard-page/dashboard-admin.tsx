import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { DashboardActions } from "@/services/dashboard/actions";
import { AdminStatisticsRequest, Statistics } from "@/services/dashboard/types";
import { formatEuroIntl } from "@/utils/format-currency";

import ChartKpi from "../statistiques-page/chart-kpi";

import { getTrendColor } from ".";

const DashboardAdmin = () => {
  const handleError = useHandleError();

  const [CAgeneratedStatistics, setCAgeneratedStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  const [
    activeCustomerAccountsStatistics,
    setActiveCustomerAccountsStatistics,
  ] = useState<Statistics>({
    total: 0,
    percentageChange: 0,
    trend: "NONE",
    data: [],
  });

  const [customerTrialAccountsStatistics, setCustomerTrialAccountsStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  const [glowavePublishedStatistics, setGlowavePublishedStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  const [PVCCardsOrderedStatistics, setPVCCardsOrderedStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  const [notificationsSentStatistics, setNotificationsSentStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  const [recoveredProspectsStatistics, setRecoveredProspectsStatistics] =
    useState<Statistics>({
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

  const [saleAccountCreatedStatistics, setSaleAccountCreatedStatistics] =
    useState<Statistics>({
      total: 0,
      percentageChange: 0,
      trend: "NONE",
      data: [],
    });

  useEffect(() => {
    const fetchCAgeneratedStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res = await DashboardActions.CAGeneratedStatistics(dataRequest);
        setCAgeneratedStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchActiveCustomerAccountsStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res =
          await DashboardActions.ActiveCustomerAccountsStatistics(dataRequest);
        setActiveCustomerAccountsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchCustomerTrialAccountsStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res =
          await DashboardActions.CustomerTrialAccountsStatistics(dataRequest);
        setCustomerTrialAccountsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchGlowavePublishedStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        type: "PUBLISHED",
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res =
          await DashboardActions.GlowavePublishedStatistics(dataRequest);
        setGlowavePublishedStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchPVCCardsOrderedStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res =
          await DashboardActions.PVCCardsOrderedStatistics(dataRequest);
        setPVCCardsOrderedStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchNotificationsSentStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res =
          await DashboardActions.NotificationsSentStatistics(dataRequest);
        setNotificationsSentStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchRecoveredProspectsStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        type: "EXCHANGE",
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res = await DashboardActions.WaterSavingsStatistics(dataRequest);
        setRecoveredProspectsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchWaterSavingsStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        type: "VIEW",
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res = await DashboardActions.WaterSavingsStatistics(dataRequest);
        setWaterSavingsStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    const fetchSaleAccountCreatedStatistics = async () => {
      const dataRequest: AdminStatisticsRequest = {
        timeType: "month",
        timeValue: "24",
        startAt: undefined,
        endAt: undefined,
      };
      try {
        const res =
          await DashboardActions.SaleAccountCreatedStatistics(dataRequest);
        setSaleAccountCreatedStatistics(res.payload);
      } catch (error) {
        handleError(error);
      }
    };

    fetchCAgeneratedStatistics();
    fetchActiveCustomerAccountsStatistics();
    fetchCustomerTrialAccountsStatistics();
    fetchGlowavePublishedStatistics();
    fetchPVCCardsOrderedStatistics();
    fetchNotificationsSentStatistics();
    fetchRecoveredProspectsStatistics();
    fetchWaterSavingsStatistics();
    fetchSaleAccountCreatedStatistics();
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
        {/* CA generated */}
        <ChartKpi
          title="CA généré"
          subtitle="Total des revenus générés"
          value={`€${formatEuroIntl(CAgeneratedStatistics.total)}`}
          change={CAgeneratedStatistics.percentageChange}
          color={getTrendColor(CAgeneratedStatistics.trend)}
          chartData={CAgeneratedStatistics.data}
          index={0}
        />

        {/* Active customer accounts */}
        <ChartKpi
          title="Comptes clients actifs"
          subtitle="Total des comptes actuellement actifs"
          value={activeCustomerAccountsStatistics.total.toLocaleString("fr-FR")}
          change={activeCustomerAccountsStatistics.percentageChange}
          color={getTrendColor(activeCustomerAccountsStatistics.trend)}
          chartData={activeCustomerAccountsStatistics.data}
          index={1}
        />

        {/* Trial version customer accounts */}
        <ChartKpi
          title="Comptes clients version essai"
          subtitle="Total des comptes en période d'essai"
          value={customerTrialAccountsStatistics.total.toLocaleString("fr-FR")}
          change={customerTrialAccountsStatistics.percentageChange}
          color={getTrendColor(customerTrialAccountsStatistics.trend)}
          chartData={customerTrialAccountsStatistics.data}
          index={2}
        />

        {/* Glowave published */}
        <ChartKpi
          title="GloWave publiées"
          subtitle="Total des glowave publiés"
          value={glowavePublishedStatistics.total.toLocaleString("fr-FR")}
          change={glowavePublishedStatistics.percentageChange}
          color={getTrendColor(glowavePublishedStatistics.trend)}
          chartData={glowavePublishedStatistics.data}
          index={3}
        />

        {/* PVC cards ordered */}
        <ChartKpi
          title="Carte PVC commandées"
          subtitle="Total des cartes commandées"
          value={PVCCardsOrderedStatistics.total.toLocaleString("fr-FR")}
          change={PVCCardsOrderedStatistics.percentageChange}
          color={getTrendColor(PVCCardsOrderedStatistics.trend)}
          chartData={PVCCardsOrderedStatistics.data}
          index={4}
        />

        {/* Notifications sent */}
        <ChartKpi
          title="Notifications envoyées"
          subtitle="Total messages envoyés"
          value={notificationsSentStatistics.total.toLocaleString("fr-FR")}
          change={notificationsSentStatistics.percentageChange}
          color={getTrendColor(notificationsSentStatistics.trend)}
          chartData={notificationsSentStatistics.data}
          index={5}
        />

        {/* Recovered prospects */}
        <ChartKpi
          title="Prospects récupérés"
          subtitle="Total des prospects obtenus"
          value={recoveredProspectsStatistics.total.toLocaleString("fr-FR")}
          change={recoveredProspectsStatistics.percentageChange}
          color={getTrendColor(recoveredProspectsStatistics.trend)}
          chartData={recoveredProspectsStatistics.data}
          index={6}
        />

        {/* Water savings */}
        <ChartKpi
          title="Économies d'eau (en litre)"
          subtitle="Total d'eau économisée"
          value={waterSavingsStatistics.total.toLocaleString("fr-FR")}
          change={waterSavingsStatistics.percentageChange}
          color={getTrendColor(waterSavingsStatistics.trend)}
          chartData={waterSavingsStatistics.data}
          index={7}
        />

        {/* sale account */}
        <ChartKpi
          title="Compte revendeur"
          subtitle="Total des comptes de ventes"
          value={saleAccountCreatedStatistics.total.toLocaleString("fr-FR")}
          change={saleAccountCreatedStatistics.percentageChange}
          color={getTrendColor(saleAccountCreatedStatistics.trend)}
          chartData={saleAccountCreatedStatistics.data}
          index={8}
        />
      </div>
    </>
  );
};

export default DashboardAdmin;
