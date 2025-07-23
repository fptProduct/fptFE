import LogoGlowave from "@/assets/LogoGlowave.svg";
import union from "@/assets/Union.svg";
const HeaderSignin = () => {
  return (
    <header className="flex items-center justify-between border-b border-[#2D2B33] p-4 md:border-none">
      <div className="flex items-center gap-1">
        <img src={LogoGlowave} className="h-6 w-24" alt="" />
      </div>
      <div className="gap-2 flex-center">
        <img src={union} className="size-4" alt="" />
        <button className="text-sm text-white transition-colors">
          Se connecter
        </button>
      </div>
    </header>
  );
};

export default HeaderSignin;
