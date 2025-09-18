import AppIcon from "@/components/app/app-icon";

interface RoleInfoCardProps {
  onClose: () => void;
}

const RoleInfoCard = ({ onClose }: RoleInfoCardProps) => {
  // Function to handle closing the popup
  const handleClose = () => {
    onClose();
  };
  return (
    <div className="background-calendar card-border-3 h-max w-[460px] rounded-xl p-3 backdrop-blur-[60px] backdrop-filter">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-medium text-white">Admin</h3>
        <AppIcon
          src="/assets/close-icon.svg#id"
          width={18}
          height={18}
          onClick={handleClose}
          className="cursor-pointer"
        />
      </div>
      <p className="mt-[2px] text-sm font-medium text-lavenderGray">
        Accès complet à l'application
        <br />
        Les administrateurs peuvent gérer tous les aspects de l'application :
        configuration, utilisateurs, permissions, contenu et paramètres globaux.
        C'est le rôle avec le plus de responsabilités.
      </p>

      <h3 className="mt-3 text-base font-medium text-white">Modérateur</h3>
      <p className="mt-[2px] text-sm font-medium text-lavenderGray">
        Gestion d’un groupe d’utilisateurs
        <br />
        Les modérateurs ont accès à des outils de gestion pour superviser un ou
        plusieurs groupes d’utilisateurs. Ils peuvent modifier les profils,
        attribuer des rôles dans leur périmètre et modérer le contenu généré par
        les utilisateurs.
      </p>

      <h3 className="mt-3 text-base font-medium text-white">Utilisateur</h3>
      <p className="mt-[2px] text-sm font-medium text-lavenderGray">
        Accès limité à la modification de l’application
        <br />
        Les utilisateurs ont un accès restreint, centré sur l’utilisation de
        l’application et la personnalisation de leur propre expérience. Ils ne
        peuvent ni modifier les paramètres globaux, ni gérer d’autres membres.
      </p>
    </div>
  );
};

export default RoleInfoCard;
