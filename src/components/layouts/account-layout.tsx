import { Outlet } from "react-router";

import NavbarAccountMobile from "../modules/account/navbar-account-mobile";
import SidebarAccount from "../modules/account/sidebar-account";
import SidebarIphone from "../modules/dashboard/_components/sidebar-mobile";

const AccountLayout = () => {
  return (
    <div className="flex">
      <SidebarAccount className="hidden lg:block" />
      <SidebarIphone />
      <main className="ml-0 min-h-screen flex-1 bg-blackViolet px-4 md:px-0 lg:ml-[220px]">
        <NavbarAccountMobile className="mt-[62px] block lg:hidden" />
        <Outlet />
      </main>
    </div>
  );
};

export default AccountLayout;
