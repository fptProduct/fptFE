import { useState } from "react";
import { Link } from "react-router-dom";

import PopupGenMe from "@/components/app/popup-gen-me";
import PopupSubscription from "@/components/app/popup-subcription";

import { RouteNames } from "@/services/app/route-names";

import NavbarIphone from "../dashboard/_components/sidebar-mobile";
import SelectPopup from "../dashboard/create-glowave/_components/select-popup";

function DumbPage() {
  const [isSelectPopupOpen, setIsSelectPopupOpen] = useState(false);

  return (
    <div>
      <PopupGenMe onClose={() => {}} />
      <PopupSubscription />
      <h1>DumbPage</h1>
      <p>
        Go back to <Link to={RouteNames.Home}>Home</Link>
        <NavbarIphone />
      </p>

      {/* Button để mở SelectPopup */}
      <button
        onClick={() => setIsSelectPopupOpen(true)}
        className="rounded-lg bg-blueViolet px-4 py-2 text-sm text-white transition-all duration-200 hover:bg-opacity-90"
      >
        Créer
      </button>

      {/* SelectPopup component */}
      <SelectPopup
        isOpen={isSelectPopupOpen}
        onClose={() => setIsSelectPopupOpen(false)}
      />
    </div>
  );
}

export default DumbPage;
//
