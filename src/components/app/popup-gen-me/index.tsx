import { useMemo, useState } from "react";

import AddLink from "./components/add-link";
import CreateMode from "./components/create-mode";
import CreateNameMode from "./components/create-name-mode";
import CreateProfile from "./components/create-profile";
import HeaderPopup from "./components/header-popup";
import type { SocialMediaItemType } from "./components/social-media";
import SocialMedia from "./components/social-media";

const steps = [
  { name: "createMode", progress: 20 },
  { name: "socialMedia", progress: 40 },
  { name: "addLink", progress: 60 },
  { name: "createProfile", progress: 80 },
  { name: "createNameMode", progress: 100 },
];

const PopupGenMe = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSocials, setSelectedSocials] = useState<SocialMediaItemType[]>(
    [],
  );

  const handleNext = () =>
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handleBack = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const StepComponent = useMemo(() => {
    switch (steps[currentStep].name) {
      case "createMode":
        return <CreateMode onNext={handleNext} />;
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
        return <CreateProfile onNext={handleNext} />;
      case "createNameMode":
        return <CreateNameMode onNext={handleNext} />;
      default:
        return null;
    }
  }, [currentStep, selectedSocials, handleNext]);

  return (
    <div>
      <HeaderPopup
        progressValue={steps[currentStep].progress}
        onNext={handleNext}
        onBack={handleBack}
        canGoBack={currentStep > 0}
        canGoNext={currentStep < steps.length - 1}
      />
      {StepComponent}
    </div>
  );
};

export default PopupGenMe;
