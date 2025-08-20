import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";
import { getValidatedUserRole, USER_ROLES } from "@/utils/get-role";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import NotificationPushAdmin from "./notification-push-super-admin";
import NotificationPushUser from "./notification-push-user";

const NotificationPushPage = () => {
  const location = useLocation();
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const navigate = useNavigate();
  const role = getValidatedUserRole();

  const queryParams = new URLSearchParams(location.search);
  const tab = queryParams.get("tab") || "notification";

  const handleBackToRoot = () => {
    navigate(`${RouteNames.Notifications}?tab=${tab}`);
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex flex-1 items-center justify-between">
          <div className="flex-1">
            <ButtonReturn onClick={handleBackToRoot} />
          </div>
          <p className="hidden flex-1 text-center text-lg font-semibold md:block">
            Notification Push
          </p>
          <p className="block flex-1 text-center text-lg font-semibold md:hidden">
            Ma GloWave
          </p>
          <div className="flex-1"></div>
        </div>
      </NavBar>
      {role === USER_ROLES.SUPER_ADMIN ? (
        <NotificationPushAdmin />
      ) : (
        <NotificationPushUser />
      )}
    </div>
  );
};

export default NotificationPushPage;
