// import CommonButton from "@/components/common/button";
// import CardNotification from "@/components/common/card-notification";
import Button from "@/components/modules/dashboard/mes-gloWave/components/button";
import Chart from "@/components/modules/dashboard/mes-gloWave/components/chart";

const chartTitles = [
  "Nombre de vues",
  "Économies d’eau",
  "Économies financières",
  "Applications installées",
  "Abonnés",
  "Notifications envoyées",
];

const buttonTitles = [
  "Créer une GloWave ou modèle",
  "Créer une notification",
  "Commander une carte PVC",
  "Parrainage",
];

const DashboardPage = () => {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
        {chartTitles.map((title) => (
          <Chart key={title} title={title} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 px-3 pb-6 md:grid-cols-2 lg:grid-cols-4">
        {buttonTitles.map((title) => (
          <Button key={title} title={title} />
        ))}
      </div>
    </>
  );
};

export default DashboardPage;
