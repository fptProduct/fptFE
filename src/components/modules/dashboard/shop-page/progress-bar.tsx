import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  currentStep: number;
  steps: string[];
  onStepClick?: (step: number) => void;
}

const ProgressBar = ({ currentStep, steps, onStepClick }: ProgressBarProps) => {
  const handleStepClick = (step: number) => {
    if (currentStep > step && onStepClick) {
      onStepClick(step);
    }
  };
  return (
    <div className="flex items-center justify-center pb-[60px] pt-4 lg:py-[60px]">
      {/* Step 1 */}
      <div className="relative flex min-w-[150px] sm:min-w-[180px]">
        <div className="flex flex-col items-center">
          {/* Circle */}
          <div
            className={cn(
              "flex h-[30px] w-[30px] items-center justify-center rounded-full border text-sm font-medium transition-colors",
              currentStep === 1
                ? "border-electricPurple bg-electricPurple text-black"
                : currentStep > 1
                  ? "border-electricPurple bg-electricPurple text-white"
                  : "border-gray-700 bg-transparent text-gray-500",
            )}
            onClick={() => handleStepClick(1)}
          >
            {currentStep > 1 ? (
              <AppIcon
                src="/assets/checked-icon.svg"
                width={14}
                height={10}
                className="cursor-pointer"
              />
            ) : (
              1
            )}
          </div>
          {/* Label */}
          <span
            className={cn(
              "mt-2 text-sm font-medium transition-colors",
              currentStep === 1 ? "text-white" : "text-lavenderGray",
            )}
          >
            {steps[0]}
          </span>
        </div>
        {/* Line connector */}
        <div
          className={cn(
            "absolute left-[36px] top-4 h-[1px] w-[126px] transition-colors sm:w-[156px]",
            currentStep > 1 ? "bg-electricPurple" : "background-card-5",
          )}
        />
      </div>

      {/* Step 2 */}
      <div className="relative flex min-w-[150px] sm:min-w-[180px]">
        <div className="flex flex-col items-center">
          {/* Circle */}
          <div
            className={cn(
              "flex h-[30px] w-[30px] items-center justify-center rounded-full border text-sm font-semibold transition-colors",
              currentStep === 2
                ? "border-electricPurple bg-electricPurple text-black"
                : "card-border-4 bg-transparent text-lavenderGray",
            )}
            onClick={() => handleStepClick(2)}
          >
            {currentStep > 2 ? (
              <AppIcon
                src="/assets/checked-icon.svg"
                width={14}
                height={10}
                className="cursor-pointer"
              />
            ) : (
              2
            )}
          </div>
          {/* Label */}
          <span
            className={cn(
              "mt-2 text-sm font-medium transition-colors",
              currentStep === 2 ? "text-white" : "text-lavenderGray",
            )}
          >
            {steps[1]}
          </span>
        </div>
        {/* Line connector */}
        <div
          className={cn(
            "absolute left-[42px] top-4 h-[1px] w-[124px] transition-colors sm:w-[154px]",
            currentStep > 2 ? "bg-electricPurple" : "background-card-5",
          )}
        />
      </div>

      {/* Step 3 */}
      <div className="relative flex w-max">
        <div className="flex flex-col items-center">
          {/* Circle */}
          <div
            className={cn(
              "flex h-[30px] w-[30px] items-center justify-center rounded-full border text-sm font-semibold transition-colors",
              currentStep === 3
                ? "border-[#9D4BFF] bg-[#9D4BFF] text-black"
                : currentStep > 3
                  ? "border-electricPurple bg-electricPurple text-black"
                  : "card-border-4 bg-transparent text-lavenderGray",
            )}
            onClick={() => handleStepClick(3)}
          >
            {currentStep > 3 ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                  fill="#9D4BFF"
                />
              </svg>
            ) : (
              3
            )}
          </div>
          {/* Label */}
          <span
            className={cn(
              "mt-2 text-sm font-medium transition-colors",
              currentStep === 3 ? "text-white" : "text-lavenderGray",
            )}
          >
            {steps[2]}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
