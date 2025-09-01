import { Link } from "react-router-dom";

import CommonButton from "@/components/common/button";

import { RouteNames } from "@/services/app/route-names";

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="mx-auto max-w-md p-6 text-center">
        <h1 className="mb-4 text-6xl font-bold">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">Non trouvé</h2>
        <p className="mb-6">
          Désolé, le lien auquel vous essayez d'accéder n'existe pas ou a été
          supprimé.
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

export default NotFoundPage;
