import { Link } from "react-router-dom";

import PopupGenMe from "@/components/app/popup-gen-me";
import PopupSubscription from "@/components/app/popup-subcription";
import NavbarIphone from "@/components/modules/dashboard/_components/navbar-mobile";

import { RouteNames } from "@/services/app/route-names";

function DumbPage() {
  return (
    <div>
      <PopupGenMe onClose={() => {}} />
      <PopupSubscription />
      <h1>DumbPage</h1>
      <p>
        Go back to <Link to={RouteNames.Home}>Home</Link>
        <NavbarIphone />
      </p>
    </div>
  );
}

export default DumbPage;
