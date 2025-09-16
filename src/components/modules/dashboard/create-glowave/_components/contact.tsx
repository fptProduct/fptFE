import { Controller, ControllerRenderProps, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

import LockIcon from "@/assets/lock-red.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import { cn } from "@/lib/utils";
import { NAME_REGEX, PHONE_NUMBER_REGEX } from "@/services/app/regex";

import { ContactType } from "..";

interface ContactProps {
  profileMode?: "glowave" | "model";
  contact?: ContactType;
  setContact: React.Dispatch<React.SetStateAction<ContactType>>;
  // Lock state props
  lockStates?: {
    color: boolean;
  };
  onLockToggle?: () => void;
}

export const optionalEmpty = (schema: z.ZodString) =>
  z
    .union([schema, z.literal("")])
    .transform((v) => (v === "" ? undefined : v))
    .optional();

export const contactSchema = z.object({
  firstName: optionalEmpty(
    z
      .string()
      .trim()
      .min(2, "Le prénom doit comporter au moins 2 caractères")
      .max(25, "Le prénom doit comporter moins de 25 caractères")
      .regex(
        NAME_REGEX,
        "Le prénom ne peut pas contenir de chiffres ni de caractères spéciaux",
      ),
  ),

  lastName: optionalEmpty(
    z
      .string()
      .trim()
      .min(2, "Le nom doit comporter au moins 2 caractères")
      .max(25, "Le nom doit comporter moins de 25 caractères")
      .regex(
        NAME_REGEX,
        "Le nom ne peut pas contenir de chiffres ni de caractères spéciaux",
      ),
  ),

  phoneNumber: optionalEmpty(
    z
      .string()
      .trim()
      .max(25, "Le numéro de téléphone ne doit pas dépasser 25 chiffres")
      .regex(PHONE_NUMBER_REGEX, "Numéro de téléphone invalide"),
  ),

  email: optionalEmpty(
    z
      .string()
      .trim()
      .max(100, "L'email doit comporter moins de 100 caractères")
      .email("Adresse email invalide")
      .refine(
        (val) => {
          const [local] = val.split("@");
          return local.length <= 64;
        },
        {
          message: "Adresse email invalide",
        },
      ),
  ),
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
  lockStates = { color: false },
  onLockToggle,
}: ContactPageProps) => {
  const isModel = profileMode === "model";

  // toggleSwitch is now handled by parent
  const toggleSwitch = () => {
    onToggleEnabled();
  };

  const { control, handleSubmit } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: contact?.firstName,
      lastName: contact?.lastName,
      phoneNumber: contact?.phoneNumber,
      email: contact?.email,
    },
    mode: "onChange",
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log(data);
    // setContact(data);
  };

  const onFieldChange = (
    field: ControllerRenderProps<ContactFormValues>,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = e.target;
    field.onChange(value);
    const normalized = value.trim() === "" ? undefined : value;
    setContact((prev) => ({ ...prev, [name]: normalized }));
  };

  return (
    <div className={cn(isModel && "rounded-xl bg-lightGray p-3")}>
      {isModel && (
        <div className="flex w-full justify-end">
          <button onClick={() => onLockToggle?.()}>
            <img
              src={lockStates.color ? LockIcon : UnlockIcon}
              alt={lockStates.color ? "lock" : "unlock"}
              className={cn(
                "rounded-sm p-[5px] transition-colors",
                lockStates.color ? "bg-LockRed" : "card-social",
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
          onClick={toggleSwitch}
          className={cn(
            "relative flex h-[19px] w-9 items-center rounded-full transition-colors duration-300",
            isEnabled ? "bg-blueViolet" : "bg-darkGray",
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
                onChange={(e) => onFieldChange(field, e)}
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
                onChange={(e) => onFieldChange(field, e)}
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
                onChange={(e) => onFieldChange(field, e)}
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
                onChange={(e) => onFieldChange(field, e)}
              />
            )}
          />
        </div>
      </form>
    </div>
  );
};

export default ContactPage;
