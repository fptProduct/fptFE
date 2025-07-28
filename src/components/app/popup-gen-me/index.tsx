import { useMemo, useState } from "react";

import AddLink from "./components/add-link";
import CreateMode from "./components/create-mode";
import CreateNameMode from "./components/create-name-mode";
import CreateProfile from "./components/create-profile";
import HeaderPopup from "./components/header-popup";
import type { SocialMediaItemType } from "./components/social-media";
import SocialMedia from "./components/social-media";

const steps = [
  { name: "createMode", progress: 25 },
  { name: "socialMedia", progress: 50 },
  { name: "addLink", progress: 75 },
  { name: "createProfile", progress: 100 },
  { name: "createNameMode", progress: 100 },
];

interface PopupGenMeProps {
  onClose: () => void;
}
const PopupGenMe = ({ onClose }: PopupGenMeProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSocials, setSelectedSocials] = useState<SocialMediaItemType[]>(
    [],
  );

  const [checkSkipToNameMode, setCheckSkipToNameMode] = useState(false);

  const handleNext = () => {
    if (checkSkipToNameMode || currentStep === steps.length - 2) {
      onClose();
    } else {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 2));
    }
  };

  const handleBack = () => {
    if (checkSkipToNameMode) {
      setCurrentStep(0);
      setCheckSkipToNameMode(false);
    } else {
      setCurrentStep((prev) => Math.max(prev - 1, 0));
    }
  };

  const StepComponent = useMemo(() => {
    switch (steps[currentStep].name) {
      case "createMode":
        return (
          <CreateMode
            onNext={handleNext}
            onSkipToNameMode={() => {
              setCheckSkipToNameMode(true);
              setCurrentStep(4);
            }}
          />
        );
      case "socialMedia":
        return (
          <SocialMedia
            onNext={handleNext}
            selected={selectedSocials}
            setSelected={setSelectedSocials}
          />
        );
      case "addLink":
        return <AddLink onNext={handleNext} listSocials={selectedSocials} />;
      case "createProfile":
        return <CreateProfile onClose={onClose} />;
      case "createNameMode":
        return <CreateNameMode onClose={onClose} />;
      default:
        return null;
    }
  }, [currentStep, selectedSocials, handleNext]);

  return (
    <div className="scrollbar-hide fixed inset-0 z-50 max-h-[100vh] overflow-y-auto bg-black">
      <HeaderPopup
        progressValue={steps[currentStep].progress}
        onNext={currentStep === steps.length - 1 ? onClose : handleNext}
        onBack={handleBack}
        canGoBack={currentStep > 0}
        canGoNext={true}
      />
      {StepComponent}
    </div>
  );
};

export default PopupGenMe;
