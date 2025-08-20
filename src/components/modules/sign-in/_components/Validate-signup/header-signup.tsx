import Logo from "@/assets/Logo.svg";

interface HeaderSignupProps {
  email?: string;
  onBackToEmail?: () => void;
}

const HeaderSignup = ({
  email = "mail@domaine.com",
  onBackToEmail,
}: HeaderSignupProps) => {
  return (
    <header className="flex items-center justify-between border-b border-GunmetalGray p-4 md:border-none md:p-4">
      <div className="flex items-center gap-2">
        <img src={Logo} className="h-6" alt="" />
        <span className="text-sm text-lavenderGray">{email}</span>
      </div>
      <div className="gap-2 flex-center">
        <button
          className="text-sm text-lavenderGray transition-colors hover:text-white"
          onClick={onBackToEmail}
        >
          Se déconnecter
        </button>
      </div>
    </header>
  );
};

export default HeaderSignup;
