import { Controller, ControllerRenderProps, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

import LockIcon from "@/assets/lock-red.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import { cn } from "@/lib/utils";
import {
  emailValidate,
  firstNameValidate,
  lastNameValidate,
  phoneNumberValidate,
} from "@/services/app/validate";
import { useFieldDisabled } from "@/utils/disable-lock-role";
import { optionalEmpty } from "@/utils/optional-empty-validation";

import { ContactType } from "..";

interface ContactProps {
  profileMode?: "glowave" | "model";
  contact?: ContactType;
  setContact: React.Dispatch<React.SetStateAction<ContactType>>;
  // Lock state props
  lockStates?: {
    contact: boolean;
  };
  onLockToggle?: () => void;
}

export const contactSchema = z.object({
  firstName: optionalEmpty(firstNameValidate),

  lastName: optionalEmpty(lastNameValidate),

  phoneNumber: optionalEmpty(phoneNumberValidate),

  email: optionalEmpty(emailValidate),
});

type ContactFormValues = z.output<typeof contactSchema>;

interface ContactPageProps extends ContactProps {
  isEnabled: boolean;
  onToggleEnabled: () => void;
}

const ContactPage = ({
  profileMode = "glowave",
  contact,
  setContact,
  isEnabled,
  onToggleEnabled,
  lockStates = { contact: false },
  onLockToggle,
}: ContactPageProps) => {
  const isModel = profileMode === "model";
  const { isFieldDisabled, isLockIconDisabled } = useFieldDisabled(lockStates);

  // toggleSwitch is now handled by parent
  const toggleSwitch = () => {
    onToggleEnabled();
  };

  const phoneInputRegex = /^[0-9+]*$/;

  const { control, handleSubmit, setValue } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: contact?.firstName || "",
      lastName: contact?.lastName || "",
      phoneNumber: contact?.phoneNumber || "",
      email: contact?.email || "",
    },
    mode: "onChange",
  });

  const onFieldChange = (
    field: ControllerRenderProps<ContactFormValues>,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = e.target;
    field.onChange(value);
    setContact((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (data: ContactFormValues) => {
    console.log(data);
    // setContact(data);
  };

  return (
    <div
      className={cn(
        (isModel || lockStates.contact) && "rounded-xl bg-lightGray p-3",
        (isFieldDisabled("contact") || (!isModel && lockStates.contact)) &&
          "cursor-not-allowed",
      )}
    >
      {(isModel || lockStates.contact) && (
        <div className="flex w-full justify-end">
          <button
            onClick={() => onLockToggle?.()}
            disabled={isLockIconDisabled || (!isModel && lockStates.contact)}
            className={cn(
              (isLockIconDisabled || (!isModel && lockStates.contact)) &&
                "cursor-not-allowed",
            )}
          >
            <img
              src={lockStates.contact ? LockIcon : UnlockIcon}
              alt={lockStates.contact ? "lock" : "unlock"}
              className={cn(
                "rounded-sm p-[5px] transition-colors",
                lockStates.contact ? "bg-LockRed" : "card-social",
              )}
            />
          </button>
        </div>
      )}
      <div className="mt-3 flex items-center justify-between">
        <h2 className="text-base font-medium text-white md:text-lg">
          Ajout de répertoire
        </h2>

        {/* Switch */}
        <button
          onClick={() => toggleSwitch()}
          disabled={
            isFieldDisabled("contact") || (!isModel && lockStates.contact)
          }
          className={cn(
            "relative flex h-[19px] w-9 items-center rounded-full transition-colors duration-300",
            isEnabled ? "bg-blueViolet" : "bg-darkGray",
            (isFieldDisabled("contact") || (!isModel && lockStates.contact)) &&
              "cursor-not-allowed opacity-50",
          )}
        >
          <div
            className={cn(
              "absolute top-1/2 h-[14px] w-[14px] -translate-y-1/2 rounded-full bg-blackViolet transition-transform duration-300 will-change-transform",
              isEnabled ? "translate-x-[18px]" : "translate-x-[3px]",
            )}
          />
        </button>
      </div>

      <p className="mt-2 text-sm text-lavenderGray">
        Ces coordonnées apparaîtront dans le fichier VCF que vos contacts
        pourront ajouter à leur répertoire
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className={cn(
          "mb-16 mt-2 space-y-4 overflow-hidden transition-all duration-300 sm:mb-0",
          isEnabled
            ? "pointer-events-auto max-h-[1000px] opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        {/* Nom */}
        <div>
          <BaseLabel title="Nom" />
          <Controller
            name="lastName"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre nom"
                error={error?.message}
                disabled={
                  isFieldDisabled("contact") || (!isModel && lockStates.contact)
                }
                isShowClear={
                  !isFieldDisabled("contact") ||
                  (!isModel && !lockStates.contact)
                }
                onChange={(e) => onFieldChange(field, e)}
                setValue={(name, value) =>
                  setValue(name as keyof ContactFormValues, value)
                }
              />
            )}
          />
        </div>

        {/* Prénom */}
        <div>
          <BaseLabel title="Prénom" />
          <Controller
            name="firstName"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre prénom"
                error={error?.message}
                disabled={
                  isFieldDisabled("contact") || (!isModel && lockStates.contact)
                }
                isShowClear={
                  !isFieldDisabled("contact") ||
                  (!isModel && !lockStates.contact)
                }
                onChange={(e) => onFieldChange(field, e)}
                setValue={(name, value) =>
                  setValue(name as keyof ContactFormValues, value)
                }
              />
            )}
          />
        </div>

        {/* Téléphone */}
        <div>
          <BaseLabel title="Téléphone" />
          <Controller
            name="phoneNumber"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre téléphone"
                error={error?.message}
                disabled={
                  isFieldDisabled("contact") || (!isModel && lockStates.contact)
                }
                isShowClear={
                  !isFieldDisabled("contact") ||
                  (!isModel && !lockStates.contact)
                }
                onChange={(e) => {
                  if (!phoneInputRegex.test(e.target.value)) return;
                  onFieldChange(field, e);
                }}
                setValue={(name, value) =>
                  setValue(name as keyof ContactFormValues, value)
                }
              />
            )}
          />
        </div>

        {/* Adresse email */}
        <div>
          <BaseLabel title="Adresse email" />
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre adresse email"
                error={error?.message}
                disabled={
                  isFieldDisabled("contact") || (!isModel && lockStates.contact)
                }
                isShowClear={
                  !isFieldDisabled("contact") ||
                  (!isModel && !lockStates.contact)
                }
                onChange={(e) => onFieldChange(field, e)}
                setValue={(name, value) =>
                  setValue(name as keyof ContactFormValues, value)
                }
              />
            )}
          />
        </div>
      </form>
    </div>
  );
};

export default ContactPage;
