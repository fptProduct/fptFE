import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import { Checkbox } from "@/components/ui/checkbox";

import logo from "@/assets/Logo-1.svg";
import { requestPermission } from "@/fcm";
// import useHandleError from "@/hooks/use-handle-error";
import useHandleFormError from "@/hooks/use-handle-form-error";
import { setAxiosToken, setAxiosTokenWithoutInterceptor } from "@/lib/axios";
import { AppActions } from "@/services/app/actions";
import { CURRENT_PATH } from "@/services/app/constants";
import { RouteNames } from "@/services/app/route-names";
import { emailValidate } from "@/services/app/validate";
import { AuthActions } from "@/services/auth/actions";
import { MessageTopicActions } from "@/services/message-topic/actions";
import { UserActions } from "@/services/user/actions";

const emailSchema = z.object({
  email: emailValidate,
  code: z.string().min(1, "Champ requis"),
});

type FormValues = z.infer<typeof emailSchema>;

interface FormEmailProps {
  isVerification: boolean;
  setIsVerification: (show: boolean) => void;
  onBackToEmail?: () => void;
}

const FormEmail = ({
  isVerification,
  setIsVerification,
  // onBackToEmail,
}: FormEmailProps) => {
  const handleFormError = useHandleFormError();
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [emailExists, setEmailExists] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  // const handleError = useHandleError();

  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
    getValues,
    trigger,
    ...form
  } = useForm<FormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
      code: "",
    },
    mode: hasSubmitted ? "onChange" : "onSubmit",
  });

  const navigate = useNavigate();

  const handleSubmitEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setHasSubmitted(true);
    const isValid = await trigger("email");

    if (isValid) {
      try {
        const res = await AuthActions.SendCode(getValues("email").trim());
        setEmailExists(res.payload?.emailExists ?? false);
        toast.success(
          "Un code de vérification vous sera envoyé par e-mail. Veuillez vérifier votre boîte de réception.",
        );
        form.setValue("email", getValues("email").trim());
        setIsVerification(true);
      } catch (error: any) {
        handleFormError(form as any, error);
      }
    }
  };

  const onSubmit = async (data: FormValues) => {
    if (!acceptTerms && !emailExists) {
      toast.error(
        "Pour continuer et créer votre compte GloWave, merci d'accepter les Conditions Générales d'Utilisation et la Politique de confidentialité.",
      );
      return;
    }
    setHasSubmitted(true);
    try {
      const res = await AuthActions.VerifyCode(data.email, data.code);
      setAxiosToken(res.payload.accessToken);
      setAxiosTokenWithoutInterceptor(res.payload.accessToken);

      AppActions.setAccessToken(res.payload.accessToken);
      AppActions.setRefreshToken(res.payload.refreshToken);

      const user = await UserActions.GetMe();
      UserActions.setState({ user: user.payload });

      const savedPath = localStorage.getItem(CURRENT_PATH);

      if (savedPath && savedPath !== RouteNames.SignIn) {
        localStorage.removeItem(CURRENT_PATH);
        navigate(savedPath, { replace: true });
      } else {
        navigate(RouteNames.DashBoard, { replace: true });
      }

      const fcmToken = AppActions.getFcmToken() || (await requestPermission());

      if (fcmToken) {
        AppActions.setFcmToken(fcmToken);
        try {
          await MessageTopicActions.SubscribeMessageTopic(fcmToken);
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
          // handleError(error);
        }

        const glowaveFollow = localStorage.getItem("glowaveFollow");
        if (glowaveFollow) {
          try {
            await MessageTopicActions.UnSubscribeGlowave({
              fcmToken: fcmToken,
              glowaveId: glowaveFollow,
            });
            localStorage.removeItem("glowaveFollow");
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (error) {
            //   handleError(error);
          }
        }
      }
    } catch (error: any) {
      handleFormError(form as any, error);
    }
  };

  useEffect(() => {
    if (!isVerification) {
      form.setValue("email", "");
      form.setValue("code", "");
    }
  }, [isVerification]);

  return (
    <div className="flex w-full max-w-md flex-col items-center px-8 font-semibold md:w-[400px] md:px-0">
      {/* Logo */}
      <img src={logo} alt="GloWave Logo" className="mb-1 size-10" />

      {/* Title */}
      {isVerification ? (
        <p className="mb-8 text-xl">Vérifiez votre adresse e-mail</p>
      ) : (
        <p className="mb-8 text-xl">Quelle est votre adresse e-mail ?</p>
      )}
      {/* Form */}
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <BaseLabel title="Adresse email" />
          <div className="relative">
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder="Votre adresse email"
                    error={error?.message}
                    disabled={isVerification}
                    isShowClear={!isVerification}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSubmitEmail(e as any);
                      }
                    }}
                  />
                </>
              )}
            />
          </div>
        </div>

        {isVerification && (
          <div className="mt-4 space-y-2">
            <BaseLabel
              title={`${emailExists ? "Code de vérification" : "Code d'inscription"} – Nous venons de l'envoyer à votre adresse e-mail`}
            />
            <div className="relative">
              <Controller
                name="code"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <BaseInput
                      {...field}
                      type="text"
                      placeholder="Coller ou taper le code"
                      error={error?.message}
                    />
                  </>
                )}
              />
            </div>
          </div>
        )}
        {isVerification ? (
          <>
            {!emailExists && (
              <div className="flex items-center gap-2">
                <Checkbox
                  className="mt-1 border-lavenderGray"
                  checked={acceptTerms}
                  onCheckedChange={(checked) =>
                    setAcceptTerms(checked === true)
                  }
                />
                <div>
                  <p className="mt-[20px] text-sm font-medium text-lavenderGray">
                    En cochant cette case, j'accepte les{" "}
                    <a
                      className="cursor-pointer underline transition-all duration-300 hover:text-blueViolet"
                      href="https://www.glowave.app/conditions-generales-utilisation"
                      target="_blank"
                    >
                      Conditions Générales d'Utilisation
                    </a>{" "}
                    et la{" "}
                    <a
                      className="cursor-pointer underline transition-all duration-300 hover:text-blueViolet"
                      href="https://www.glowave.app/politique-de-confidentialite"
                      target="_blank"
                    >
                      Politique de confidentialité.
                    </a>
                  </p>

                  {/* <p
                  className="mt-[20px] cursor-pointer text-center text-sm font-medium text-white underline"
                  onClick={onBackToEmail}
                >
                  Changer l’adresse email
                </p> */}
                </div>
              </div>
            )}

            <CommonButton
              className="mt-[20px] h-[38px] w-full"
              type="submit"
              isLoading={isLoading}
            >
              <span className="text-base">Continuer</span>
            </CommonButton>
          </>
        ) : (
          <CommonButton
            className="mt-8 h-[38px] w-full"
            type="button"
            isLoading={isLoading}
            onClick={handleSubmitEmail}
          >
            <span className="text-base">Se connecter</span>
          </CommonButton>
        )}

        {/* Note */}
        {/* <p className="mt-4 text-center text-sm font-medium text-lavenderGray">
          En vous inscrivant, vous acceptez nos{" "}
          <a href="#" className="font-medium underline">
            conditions d'utilisation
          </a>{" "}
          et{" "}
          <a href="#" className="font-medium underline">
            notre politique de confidentialité
          </a>
          .
        </p> */}
        {/* Change email link */}
        {/* <p className="mt-[20px] text-center text-sm font-medium text-white underline">
          Changer l’adresse email
        </p> */}
      </form>
    </div>
  );
};

export default FormEmail;
