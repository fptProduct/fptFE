import { useState } from "react";

import FormEmail from "./_components/Validate-email/form-email";
import Header from "./_components/Validate-email/header";

const SignIn = () => {
  const [isVerification, setIsVerification] = useState(false);

  const handleBackToEmail = () => {
    setIsVerification(false);
  };

  return (
    <div className="container mx-auto flex min-h-screen flex-col">
      <Header
        showVerification={isVerification}
        onBackToEmail={handleBackToEmail}
      />
      <div className="flex-1 flex-center">
        <FormEmail
          isVerification={isVerification}
          setIsVerification={setIsVerification}
          onBackToEmail={handleBackToEmail}
        />
      </div>
    </div>
  );
};

export default SignIn;
