import LogoGlowave from "@/assets/LogoGlowave-1.svg";
import union from "@/assets/Union.svg";

interface HeaderProps {
  showVerification?: boolean;
  onBackToEmail?: () => void;
}

const Header = ({ showVerification = false, onBackToEmail }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between border-b border-GunmetalGray p-4 md:border-none">
      <div className="flex items-center gap-1">
        <img src={LogoGlowave} className="h-6 w-24" alt="" />
      </div>
      {showVerification && (
        <div
          className="cursor-pointer gap-2 flex-center"
          onClick={onBackToEmail}
        >
          <img src={union} className="size-4" alt="" />
          <button className="text-sm font-medium text-lavenderGray">
            Retour à la connexion
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
