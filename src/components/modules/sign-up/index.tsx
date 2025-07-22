import React, { useState } from "react";
import SignInForm from "./_components/Validate-email/form-email";
import HeaderSignin from "./_components/Validate-email/header";
import FormSignup from "./_components/Validate-signup/form-signup";
import HeaderSignup from "./_components/Validate-signup/header-signup";

const SignIn = () => {
    const [currentStage, setCurrentStage] = useState<'email' | 'signup'>('email');
    const [userEmail, setUserEmail] = useState("");

    const handleEmailVerified = (email: string) => {
        setUserEmail(email);
        setCurrentStage('signup');
    };

    return (
        <div className="flex min-h-screen flex-col">
            {currentStage === 'email' ? (
                <>
                    <HeaderSignin />
                    <div className="flex-1 flex-center">
                        <SignInForm onVerified={handleEmailVerified} />
                    </div>
                </>
            ) : (
                <>
                    <HeaderSignup email={userEmail} />
                    <div className="flex-1 flex-center">
                        <FormSignup />
                    </div>
                </>
            )}
        </div>
    );
};

export default SignIn;
