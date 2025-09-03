// import { Controller, useForm } from "react-hook-form";

import PopupActionConfirm from "@/components/common/popup-action-confirm";

// import AppIcon from "@/components/app/app-icon";
// import BaseInput from "@/components/common/base-input";
// import BaseLabel from "@/components/common/base-label";

// import ExchangePopup from "../dashboard/create-glowave/_components/exchange-popup";

// import { cn } from "@/lib/utils";

function DumbPage() {
  return (
    <div>
      <PopupActionConfirm
        isOpen={true}
        title="Votre GloWave est en ligne !"
        description="Souhaitez vous rajouter une carte PVC"
        cancelText="Non merci !"
        confirmText="Commander ma carte"
        onCancel={() => console.log("Cancel")}
        onConfirm={() => console.log("Confirm")}
      />
    </div>
  );
}

export default DumbPage;
//
