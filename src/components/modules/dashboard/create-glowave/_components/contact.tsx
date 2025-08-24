import { useState } from "react";
import { Controller, ControllerRenderProps, useForm } from "react-hook-form";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

import LockIcon from "@/assets/lock-red.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import { cn } from "@/lib/utils";

import { ContactType } from "..";

interface ContactProps {
  profileMode?: "glowave" | "module";
  isEditMode?: boolean;
  contact?: ContactType;
  setContact: React.Dispatch<React.SetStateAction<ContactType>>;
}

interface ContactPageProps extends ContactProps {
  isEnabled: boolean;
  onToggleEnabled: () => void;
}

const ContactPage = ({
  profileMode = "glowave",
  isEditMode = false,
  contact,
  setContact,
  isEnabled,
  onToggleEnabled,
}: ContactPageProps) => {
  const isModule = profileMode === "module" && !isEditMode;
  const [lockStates, setLockStates] = useState({
    color: false,
  });

  // toggleSwitch is now handled by parent
  const toggleSwitch = () => {
    onToggleEnabled();
  };

  const { control, handleSubmit } = useForm({
    defaultValues: {
      firstName: contact?.firstName || "",
      lastName: contact?.lastName || "",
      phone: contact?.phone || "",
      email: contact?.email || "",
    },
  });
  const handleLockToggle = (section: string) => {
    setLockStates((prev) => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }));
  };
  const onSubmit = (data: ContactType) => {
    console.log(data);
    // setContact(data);
  };

  const onFieldChange = (
    field: ControllerRenderProps<ContactType>,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = e.target;
    field.onChange(value);
    setContact((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={cn(isModule && "rounded-xl bg-lightGray p-3")}>
      {isModule && (
        <div className="flex w-full justify-end">
          <button onClick={() => handleLockToggle("color")}>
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
            name="phone"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="06 46 40 28 81"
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
                placeholder="s.miralles@anfci.fr"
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
