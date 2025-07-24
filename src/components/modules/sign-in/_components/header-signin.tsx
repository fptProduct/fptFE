import logoGlow from "@/assets/Logo Glowave.svg";
import union from "@/assets/Union.svg";

const HeaderSignin = () => {
  return (
    <header className="border-GunmetalGray flex justify-between border-b p-4 md:border-none">
      <div className="flex items-center gap-1">
        <img src={logoGlow} className="h-6 w-24" alt="logoGlow" />
      </div>
      <div className="gap-2 flex-center">
        <img src={union} className="size-4" alt="union" />
        <button className="text-sm text-white transition-colors">
          Créer un compte
        </button>
      </div>
    </header>
  );
};

export default HeaderSignin;
