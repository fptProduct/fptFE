import { useState } from "react";

import PopupRecommended from "@/components/app/popup-recommended";

import EmailForm from "./_components/Validate-email/form-email";
import Header from "./_components/Validate-email/header";
import FormSignin from "./_components/Validate-signup/form-signin";
import HeaderSignup from "./_components/Validate-signup/header-signup";

const SignIn = () => {
  const [currentStage, setCurrentStage] = useState<
    "email" | "signin" | "recommended"
  >("email");

  const [userEmail, setUserEmail] = useState("");
  const [showVerification, setShowVerification] = useState(false);
  const [isVerification, setIsVerification] = useState(false);

  const handleRecommended = () => {
    setCurrentStage("signin");
  };

  const handleBackToEmail = () => {
    setCurrentStage("email");
    setShowVerification(false);
    setIsVerification(false);
  };

  return (
    <div className="container mx-auto flex min-h-screen flex-col">
      {currentStage === "email" ? (
        <>
          <Header
            showVerification={showVerification}
            onBackToEmail={handleBackToEmail}
          />
          <div className="flex-1 flex-center">
            <EmailForm
              isVerification={isVerification}
              setIsVerification={setIsVerification}
              setUserEmail={setUserEmail}
              setShowVerification={setShowVerification}
              setCurrentStage={setCurrentStage}
            />
          </div>
        </>
      ) : currentStage === "signin" ? (
        <>
          <HeaderSignup email={userEmail} onBackToEmail={handleBackToEmail} />
          <div className="flex-1 flex-center">
            <FormSignin />
          </div>
        </>
      ) : (
        <>
          <HeaderSignup email={userEmail} onBackToEmail={handleBackToEmail} />
          <div className="flex-1 flex-center">
            <PopupRecommended onRecommended={handleRecommended} />
          </div>
        </>
      )}
    </div>
  );
};

export default SignIn;
