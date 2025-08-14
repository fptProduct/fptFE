// import { Controller, useForm } from "react-hook-form";

// import AppIcon from "@/components/app/app-icon";
// import BaseInput from "@/components/common/base-input";
// import BaseLabel from "@/components/common/base-label";
import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";

// import ExchangePopup from "../dashboard/create-glowave/_components/exchange-popup";

// import { cn } from "@/lib/utils";

function DumbPage() {
  return (
    <div>
      Test CICD
      <span className="hover:text-red-500">
        <BaseInput
          type="text"
          placeholder="Enter text"
          className="w-full"
          leftIcon={<AppIcon src="/assets/alarm-clock-svgrepo-com.svg#id" />}
        />
        {/* <AppIcon src="/assets/alarm-clock-svgrepo-com.svg" /> */}
      </span>
      {/* <PopupGenMe onClose={() => {}} />
      <PopupSubscription />
      <h1>DumbPage</h1>
      <p>
        Go back to <Link to={RouteNames.Home}>Home</Link>
        <NavbarIphone />
      </p> */}
      {/* Button để mở SelectPopup */}
      {/* <button
        onClick={() => setIsSelectPopupOpen(true)}
        className="rounded-lg bg-blueViolet px-4 py-2 text-sm text-white transition-all duration-200 hover:bg-opacity-90"
      >
        Créer
      </button> */}
      {/* SelectPopup component */}
      {/* <SelectPopup
        isOpen={isSelectPopupOpen}
        onClose={() => setIsSelectPopupOpen(false)}

      /> */}
      {/* <form className="mt-4 w-[300px]">
        <BaseLabel title="DumbPage" />
        <BaseInput />
      </form> */}
      {/* <ExchangePopup /> */}
    </div>
  );
}

export default DumbPage;
