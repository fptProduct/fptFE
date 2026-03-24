import { useMemo, useState } from "react";

// import { SocialNetworks } from "@/services/glowave/types";
import { Icon } from "@/services/icon/types";
import { useMembershipStore } from "@/services/membership/stores";

import AddLink from "./components/add-link";
import CreateMode from "./components/create-mode";
import CreateNameMode from "./components/create-name-mode";
import CreateProfile from "./components/create-profile";
import HeaderPopup from "./components/header-popup";
import SocialMedia from "./components/social-media";

const stepsOther = [
  { name: "createMode", progress: 25 },
  { name: "socialMedia", progress: 50 },
  { name: "addLink", progress: 75 },
  { name: "createProfile", progress: 100 },
  { name: "createNameMode", progress: 100 },
];

const stepsFree = [
  { name: "socialMedia", progress: 33.3333333 },
  { name: "addLink", progress: 66.6666667 },
  { name: "createProfile", progress: 100 },
];

export type SocialNetworksIcon = {
  icon: string;
  value: string;
  name: string;
  image: string;
};

interface PopupGenMeProps {
  onClose: () => void;
}
const PopupGenMe = ({ onClose }: PopupGenMeProps) => {
  const { tier } = useMembershipStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSocials, setSelectedSocials] = useState<Icon[]>([]);
  const [socialNetworks, setSocialNetworks] = useState<SocialNetworksIcon[]>(
    [],
  );
  const [checkSkipToNameMode, setCheckSkipToNameMode] = useState(false);

  const steps = tier !== "PREMIUM" ? stepsFree : stepsOther;

  const onNext = () => {
    if (
      checkSkipToNameMode ||
      (tier === "PREMIUM" && currentStep === steps.length - 2) ||
      (tier !== "PREMIUM" && currentStep === steps.length - 1)
    ) {
      onClose?.();
    } else {
      if (tier !== "PREMIUM") {
        if (currentStep === 0 && selectedSocials.length === 0) {
          setCurrentStep(2);
          return;
        }
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
      } else {
        if (currentStep === 1 && selectedSocials.length === 0) {
          setCurrentStep(3);
          return;
        }
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 2));
      }
    }
  };

  const onBack = () => {
    if (checkSkipToNameMode) {
      setCurrentStep(0);
      setCheckSkipToNameMode(false);
    } else {
      if (
        tier !== "PREMIUM" &&
        currentStep === 2 &&
        selectedSocials.length === 0
      ) {
        setCurrentStep(0);
        return;
      }

      if (
        tier === "PREMIUM" &&
        currentStep === 3 &&
        selectedSocials.length === 0
      ) {
        setCurrentStep(1);
        return;
      }

      setCurrentStep((prev) => Math.max(prev - 1, 0));
    }
  };

  const StepComponent = useMemo(() => {
    switch (steps[currentStep].name) {
      case "createMode":
        return (
          <CreateMode
            onNext={onNext}
            onSkipToNameMode={() => {
              setCheckSkipToNameMode(true);
              setCurrentStep(4);
            }}
          />
        );
      case "socialMedia":
        return (
          <SocialMedia
            onNext={onNext}
            selected={selectedSocials}
            setSelected={setSelectedSocials}
          />
        );
      case "addLink":
        return (
          <AddLink
            onNext={onNext}
            listSocials={selectedSocials}
            setSocialNetworks={setSocialNetworks}
            savedValues={socialNetworks}
          />
        );
      case "createProfile":
        return (
          <CreateProfile onClose={onClose} socialNetworks={socialNetworks} />
        );
      case "createNameMode":
        return <CreateNameMode onClose={onClose} />;
      default:
        return null;
    }
  }, [currentStep, selectedSocials, onNext]);

  return (
    <div className="fixed inset-0 z-50 max-h-[100vh] overflow-y-auto bg-blackViolet scrollbar-hide">
      <HeaderPopup
        progressValue={steps[currentStep].progress}
        onNext={
          currentStep === steps.length - 1 ||
          (tier === "PREMIUM" && currentStep === 0)
            ? onClose
            : onNext
        }
        onBack={onBack}
        canGoBack={currentStep > 0}
        canGoNext={true}
      />
      {StepComponent}
    </div>
  );
};

export default PopupGenMe;
