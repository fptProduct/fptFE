import { Link } from "react-router-dom";

import CommonButton from "@/components/common/button";

import { RouteNames } from "@/services/app/route-names";

const UnauthorizedPage = () => {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-black">
      <div className="mx-auto max-w-md p-6 text-center">
        <h2 className="mb-3 text-2xl font-semibold">Accès refusé</h2>
        <p className="mb-6">
          Vous n'avez pas la permission d'accéder à cette page.
        </p>

        <CommonButton variant="primary" className="h-[40px]">
          <Link to={RouteNames.DashBoard} className="font-medium">
            Retour à la page dashboard
          </Link>
        </CommonButton>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
