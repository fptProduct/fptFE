import { cn } from "@/lib/utils";
import { AppActions } from "@/services/app/actions";
import { RouteNames } from "@/services/app/route-names";

import AppIcon from "./app-icon";

interface NavbarModeAdminProps {
  className?: string;
}

const NavbarModeAdmin = ({ className = "" }: NavbarModeAdminProps) => {
  const onLeave = () => {
    const returnPath = AppActions.getAdminReturnPath() || RouteNames.Resellers;
    AppActions.setAccessToken(AppActions.getAdminToken() || "");
    AppActions.removeAdminToken();
    AppActions.removeAdminReturnPath();
    window.location.href = returnPath;
  };

  return (
    <div
      className={cn(
        "fixed top-0 z-[999] flex h-[43px] w-full justify-between bg-darkRoseRed px-3 py-[6px]",
        className,
      )}
    >
      <div className="sm:flex-1">
        <div
          className="flex h-max w-max cursor-pointer items-center gap-0 rounded-[6px] bg-transparent px-0 py-[6px] md:gap-[6px] md:bg-[#FFFFFF1A] md:px-2"
          onClick={onLeave}
        >
          <div className="text-white">
            <AppIcon
              src="/assets/return-icon.svg#id"
              width={5}
              height={8}
              className="hidden md:block"
            />
          </div>
          <AppIcon
            src="/assets/arrow-left-icon.svg#id"
            width={18}
            height={18}
            className="block md:hidden"
          />
          <span className="hidden text-sm font-medium text-white md:block">
            Quitter
          </span>
        </div>
      </div>
      <p className="flex flex-1 items-center justify-center text-base font-medium">
        Mode SuperAdmin
      </p>
      <div className="w-[18px] sm:flex-1"></div>
    </div>
  );
};

export default NavbarModeAdmin;
