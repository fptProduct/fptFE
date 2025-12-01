import AudienceStatistics from "./audience-statistics";
import ChartAnalytic from "./chart-analytic";
import ExchangeStatistics from "./exchange-statistics";
import MyClientsStatistics from "./my-clients-statistics";
import NotificationStatistics from "./notification-statistics";
import SavingsStatistics from "./savings-statistics";

const StatisticsSale = () => {
  return (
    <>
      <div className="pt-3">
        <MyClientsStatistics />
      </div>

      <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
        <AudienceStatistics />
        <SavingsStatistics />
        <NotificationStatistics />
        <ExchangeStatistics />
      </div>

      <div className="card-border-2 card-border-5 mb-3 rounded-[18px] p-3">
        <h2 className="mb-2 text-lg font-semibold text-lavenderGray">
          Widgets
        </h2>
        <ChartAnalytic />
      </div>
    </>
  );
};

export default StatisticsSale;
