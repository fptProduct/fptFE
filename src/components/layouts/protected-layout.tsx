import { type PropsWithChildren, useEffect } from "react";
import { useNavigate } from "react-router";

import { useAppStatus } from "@/services/app/hooks";
import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

// import { getValidatedUserRole } from "@/utils/get-role";
import { LoadingPage } from "../common/loading";

function ProtectedLayout({ children }: PropsWithChildren) {
  const { isInitialized } = useAppStatus();
  const { user } = useUserStores();

  const navigate = useNavigate();

  // const [role, setRole] = useState<string | null>(null);

  // // Get role from localStorage, default to "user" if invalid
  // useEffect(() => {
  //   const savedRole = getValidatedUserRole();
  //   setRole(savedRole);
  // }, []);

  // If the user is not logged in, redirect to the sign-in page
  useEffect(() => {
    if (isInitialized && !user?._id) {
      navigate(RouteNames.SignIn, { replace: true });
    }
  }, [isInitialized, user?._id]);

  if (!isInitialized) {
    return <LoadingPage />;
  }

  // if (role === null) {
  //   return <LoadingPage />;
  // }

  if (!user) {
    return <LoadingPage />;
  }

  return children;
}

export default ProtectedLayout;
