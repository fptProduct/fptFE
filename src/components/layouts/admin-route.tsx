import { useUserStores } from "@/services/user/stores";

import UnauthorizedPage from "../modules/unauthorized-page";

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useUserStores((state) => state.user!);

  if (!user.adminRole) {
    return <UnauthorizedPage />;
  }
  return <>{children}</>;
};

export default AdminRoute;
