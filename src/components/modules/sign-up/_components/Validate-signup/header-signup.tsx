import mark from "@/assets/mask.svg";
interface HeaderSignupProps {
  email?: string;
}

const HeaderSignup = ({ email = "mail@domaine.com" }: HeaderSignupProps) => {
  return (
    <header className="flex items-center justify-between border-b border-[#2D2B33] p-2 md:border-none md:p-4">
      <div className="flex items-center gap-2">
        <img src={mark} className="h-6" alt="" />
        <span className="text-sm text-[#9D96B0]">{email}</span>
      </div>
      <div className="gap-2 flex-center">
        <button className="text-sm text-[#9D96B0] transition-colors hover:text-white">
          Se déconnecter
        </button>
      </div>
    </header>
  );
};

export default HeaderSignup;
