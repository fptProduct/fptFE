import ChartAnalytic from "./chart-analytic";
import ChartKpi from "./chart-kpi";
import ImpactAndCommitmentStatistics from "./impact-and-commitment-statistics";
import UseAndDistributionStatistics from "./use-and-distribution-statistics";

const StatisticsAdmin = () => {
  return (
    <>
      <div className="py-3">
        <UseAndDistributionStatistics />
      </div>

      <div className="py-3">
        <h2 className="mb-2 text-lg font-semibold text-lavenderGray">
          Clics par Widget (prédéfinis)
        </h2>
        <ChartAnalytic />
      </div>

      <div className="py-3">
        <ImpactAndCommitmentStatistics />
      </div>

      <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
        <ChartKpi
          title="Volume d'eau économisé"
          subtitle="Total d'eau économisée"
          value={"0"}
          change={0}
          color={"neutral"}
          chartData={[]}
          index={0}
        />

        <ChartKpi
          title="Total économies financières"
          subtitle="Total économisé"
          value={"0"}
          change={0}
          color={"neutral"}
          chartData={[]}
          index={1}
        />
      </div>
    </>
  );
};

export default StatisticsAdmin;
