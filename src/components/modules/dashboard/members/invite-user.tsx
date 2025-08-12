import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import Overlay from "@/components/common/overlay";

import { cn } from "@/lib/utils";

import DropdownAddTo from "./dropdown-add-to";
import DropdownOption from "./dropdown-option";
import SelectMenu from "./select-menu";
import { InviteUserFormValues, inviteUserSchema } from "./validate-members";

interface InviteUserProps {
  isOpen?: boolean;
  onClose: () => void;
  className?: string;
}

const options = [
  {
    value: "Administrateur - Accès complet",
    label: "Administrateur - Accès complet",
  },
  {
    value: "Modérateur - Gestion d’un groupe d’utilisteurs",
    label: "Modérateur - Gestion d’un groupe d’utilisteurs",
  },
  { value: "Utilisateur - Accès limité", label: "Utilisateur - Accès limité" },
];

const listAddTo = [
  { value: "Aucun", label: "Aucun" },
  {
    value: "Alexandre Moinereau",
    label: "Alexandre Moinereau",
  },
  { value: "Alexis Boutonnet", label: "Alexis Boutonnet" },
  { value: "Aurélien Lafont", label: "Aurélien Lafont" },
];
const InviteUser = ({ isOpen, onClose, className }: InviteUserProps) => {
  const [isOpenMenuRole, setIsOpenMenuRole] = useState(false);
  const [isOpenMenuAddTo, setIsOpenMenuAddTo] = useState(false);
  const [selectedValueRole, setSelectedValueRole] = useState("Administrateur");
  const [selectedValueAddTo, setSelectedValueAddTo] = useState("Aucun");
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    reset,
  } = useForm<InviteUserFormValues>({
    resolver: zodResolver(inviteUserSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleOpenMenuRole = () => {
    setIsOpenMenuRole(true);
  };

  const handleOpenMenuAddTo = () => {
    setIsOpenMenuAddTo(true);
  };

  const handleSelectRole = (
    e: React.MouseEvent<HTMLSpanElement>,
    value: string,
  ) => {
    e.stopPropagation();
    setSelectedValueRole(value);
    setIsOpenMenuRole(false);
  };

  const handleSelectAddTo = (
    e: React.MouseEvent<HTMLSpanElement>,
    value: string,
  ) => {
    e.stopPropagation();
    setSelectedValueAddTo(value);
    setIsOpenMenuAddTo(false);
  };

  const resetForm = () => {
    reset();
    setSelectedValueRole("Administrateur");
    setSelectedValueAddTo("Aucun");
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };
  const onSubmit = async (data: InviteUserFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("data", {
      ...data,
      role: selectedValueRole,
      addTo: selectedValueAddTo,
    });
    resetForm();
    onClose();
  };
  return (
    <>
      <Overlay
        isOpen={isOpenMenuRole || isOpenMenuAddTo}
        onClose={() => {
          setIsOpenMenuAddTo(false);
          setIsOpenMenuRole(false);
        }}
        className="z-40 bg-transparent"
      />
      <div
        className={cn(
          "background-calendar input-border filter-blur w-[400px] rounded-xl p-5 transition-all duration-300 ease-in-out",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
          className,
        )}
      >
        <h4 className="text-base font-medium">Inviter un utilisateur</h4>
        <form className="mt-[25px]" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-[1px]">
            <BaseLabel title="Adresse email" />
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Adresse email"
                    error={error?.message}
                    className={cn(
                      (isOpenMenuRole || isOpenMenuAddTo) &&
                        "pointer-events-none",
                    )}
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-[1px]">
            <div className="flex items-center justify-between">
              <BaseLabel title="Rôles" />
              <AppIcon
                src="/assets/question-mark-icon.svg#id"
                width={12}
                height={12}
                className="mt-[1px]"
              />
            </div>
            <div className="relative">
              <SelectMenu
                selectedValue={selectedValueRole}
                onOpen={handleOpenMenuRole}
                className={cn(
                  "input-gradient filter-blur input-border w-full border bg-mutedAubergine",
                  (isOpenMenuRole || isOpenMenuAddTo) && "pointer-events-none",
                )}
              />

              <DropdownOption
                isOpen={isOpenMenuRole}
                onClose={() => setIsOpenMenuRole(false)}
                options={options || []}
                handleSelect={handleSelectRole}
                className="left-0 right-0 w-full !bg-midnightPlum"
              />
            </div>
          </div>

          <div className="mt-3 space-y-[1px]">
            <BaseLabel title="Ajouter à une GloWave" />

            <div className="relative">
              <SelectMenu
                selectedValue={selectedValueAddTo}
                onOpen={handleOpenMenuAddTo}
                className={cn(
                  "input-gradient input-border w-full border",
                  (isOpenMenuRole || isOpenMenuAddTo) && "pointer-events-none",
                )}
              />

              <DropdownAddTo
                isOpen={isOpenMenuAddTo}
                onClose={() => setIsOpenMenuAddTo(false)}
                options={listAddTo || []}
                handleSelect={handleSelectAddTo}
                className="w-full !bg-midnightPlum"
              />
            </div>
          </div>

          <div className="mt-[25px] flex gap-3">
            <CommonButton
              variant="secondary"
              type="button"
              className="flex-1"
              onClick={handleCancel}
            >
              <span className="text-base">Annuler</span>
            </CommonButton>
            <CommonButton
              variant="primary"
              className="flex-1"
              isLoading={isLoading}
            >
              <span className="text-base">Inviter</span>
            </CommonButton>
          </div>
        </form>
      </div>
    </>
  );
};

export default InviteUser;
