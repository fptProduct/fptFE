import CardManageNotification from "./card-manage-notification";

const ManageNotificationsPage = () => {
  return (
    <div className="mx-auto mt-8 max-w-[560px]">
      <h4 className="text-xl font-semibold">Notifications</h4>
      <p className="text-sm font-medium text-lavenderGray">
        Gérez la manière dont vous serez notifié
      </p>
      <div className="mt-[30px]">
        <h5 className="text-base font-medium text-lavenderGray">Par Email</h5>
        <div className="mt-[30px] space-y-3">
          <CardManageNotification
            title="GloWave News"
            desc="Restez informés des nouveautés et actualités de  GloWave."
          />
          <CardManageNotification
            title="Parrainage"
            desc="Suivez vos gains et les statuts de vos filleuls."
          />
          <CardManageNotification
            title="Prospect"
            desc="Soyez immédiatement informé lorsqu’un prospect transmet ses coordonnées."
          />
        </div>
      </div>

      <div className="mt-[30px]">
        <h5 className="text-base font-medium text-lavenderGray">
          Dans l’application
        </h5>
        <div className="mb-[80px] mt-[30px] space-y-3 lg:mb-0">
          <CardManageNotification
            title="GloWave News"
            desc="Restez informés des nouveautés et actualités de  GloWave."
          />
          <CardManageNotification
            title="Parrainage"
            desc="Suivez vos gains et les statuts de vos filleuls."
          />
          <CardManageNotification
            title="Prospect"
            desc="Soyez immédiatement informé lorsqu’un prospect transmet ses coordonnées."
          />
          <CardManageNotification
            title="Activité utilisateur"
            desc="Soyez alertés des activités importantes liées à votre compte."
          />
        </div>
      </div>
    </div>
  );
};

export default ManageNotificationsPage;
