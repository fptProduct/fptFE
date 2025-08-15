import { useState } from "react";

import PopupRecommended from "@/components/app/popup-recommended";

import SignInForm from "./_components/Validate-email/form-email";
import HeaderSignin from "./_components/Validate-email/header";
import FormSignup from "./_components/Validate-signup/form-signup";
import HeaderSignup from "./_components/Validate-signup/header-signup";

const SignUp = () => {
  const [currentStage, setCurrentStage] = useState<
    "email" | "signup" | "recommended"
  >("email");
  const [userEmail, setUserEmail] = useState("");

  const handleEmailVerified = (email: string) => {
    setUserEmail(email);
    setCurrentStage("recommended");
  };

  const handleRecommended = () => {
    setCurrentStage("signup");
  };

  return (
    <div className="container mx-auto flex min-h-screen flex-col">
      {currentStage === "email" ? (
        <>
          <HeaderSignin />
          <div className="flex-1 flex-center">
            <SignInForm onVerified={handleEmailVerified} />
          </div>
        </>
      ) : currentStage === "signup" ? (
        <>
          <HeaderSignup email={userEmail} />
          <div className="flex-1 flex-center">
            <FormSignup />
          </div>
        </>
      ) : (
        <>
          <HeaderSignup email={userEmail} />
          <div className="flex-1 flex-center">
            <PopupRecommended onRecommended={handleRecommended} />
          </div>
        </>
      )}
    </div>
  );
};

export default SignUp;
