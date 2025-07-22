import { useState } from "react";
import { useForm } from "react-hook-form";



import ButtonPrimary from "@/components/common/button-primary";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

interface SignInFormProps {
    onVerified: (email: string) => void;
}

interface FormValues {
    email: string;
    verificationCode: string;
}

const SignInForm = ({ onVerified }: SignInFormProps) => {
    const [showVerification, setShowVerification] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        getValues,
        setValue,
        watch,
    } = useForm<FormValues>({
        defaultValues: {
            email: "",
            verificationCode: "",
        }
    });

    // Helper function to convert setValue to the expected type
    const handleSetValue = (name: string, value: string) => {
        setValue(name as keyof FormValues, value);
    };

    const onSubmit = async (data: FormValues) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000));

            if (!showVerification) {
                setShowVerification(true);

            } else {

                // Call onVerified with the email when verification is successful
                onVerified(data.email);
            }
        } catch (error) {

        
    } finally {
        setIsLoading(false);
    }
};

return (
    <div className="flex w-full max-w-md flex-col items-center px-4 md:w-[400px] md:px-0">
        {/* Logo */}
        <img
            src="/src/assets/mask.svg"
            alt="GloWave Logo"
            className="mb-2 size-10"
        />

        {/* Title */}
        <p className="mb-2 text-xl">Quelle est votre adresse e-mail ?</p>

        {/* Form */}
        <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
                <BaseLabel title="Adresse email" />
                <BaseInput
                    {...register("email", {
                        required: "Champs requis.",
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Adresse email invalide"
                        }
                    })}
                    type="text"
                    placeholder="Votre adresse email"
                    error={errors.email?.message}
                    setValue={handleSetValue}
                    disabled={showVerification}
                />
            </div>

            {showVerification && (
                <div className="mt-4 space-y-2">
                    <BaseLabel title="Code d'inscription – Nous venons de l'envoyer à votre adresse e-mail" />
                    <BaseInput
                        {...register("verificationCode", {
                            required: "Champs requis."
                        })}
                        type="text"
                        placeholder="Coller ou taper le code"
                        error={errors.verificationCode?.message}
                        setValue={handleSetValue}
                    />
                </div>
            )}

            <ButtonPrimary
                title={showVerification ? "Continuer" : "Continuer avec l'e-mail"}
                className="mt-8 w-full px-5 py-2"
                type="submit"
                isLoading={isLoading}
            />

            {/* Note */}
            <p className="mt-4 text-center text-xs text-[#9D96B0]">
                En vous inscrivant, vous acceptez nos{" "}
                <a href="#" className="font-medium underline">
                    conditions d'utilisation
                </a>{" "}
                et{" "}
                <a href="#" className="font-medium underline">
                    notre politique de confidentialité
                </a>
                .
            </p>
        </form>
    </div>
);
};

export default SignInForm;
