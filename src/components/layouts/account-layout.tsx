import { Outlet } from "react-router";

import useCheckAdmin from "@/hooks/use-check-admin";
import { cn } from "@/lib/utils";

import NavbarModeAdmin from "../app/navbar-mode-admin";
import NavbarAccountMobile from "../modules/account/navbar-account-mobile";
import SidebarAccount from "../modules/account/sidebar-account";
import SidebarIphone from "../modules/dashboard/_components/sidebar-mobile";

const AccountLayout = () => {
  const isAdminMode = useCheckAdmin();

  return (
    <div className="flex min-w-0">
      {isAdminMode && <NavbarModeAdmin />}

      <SidebarAccount
        className={cn(
          "hidden flex-shrink-0 lg:block",
          isAdminMode && "top-[43px]",
        )}
      />
      <SidebarIphone />
      <main
        className={cn(
          "relative ml-0 min-h-screen min-w-0 flex-1 overflow-x-auto bg-blackViolet px-4 md:static md:px-0 lg:ml-[220px]",
          isAdminMode && "pt-[43px] scrollbar-hide",
        )}
      >
        <NavbarAccountMobile className="mt-[62px] block lg:hidden" />
        <Outlet />
      </main>
    </div>
  );
};

export default AccountLayout;
