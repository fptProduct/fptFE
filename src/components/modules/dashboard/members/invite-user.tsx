import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { TeamActions } from "@/services/team/actions";
import { InviteMembersRequest } from "@/services/team/types";
import { addOrRemoveStringArray } from "@/utils/add-or-remove-string-array";

import DropdownAddTo from "./dropdown-add-to";
import DropdownOption from "./dropdown-option";
import RoleInfoCard from "./role-info-card";
import SelectMenu from "./select-menu";
import { InviteUserFormValues, inviteUserSchema } from "./validate-members";

interface InviteUserProps {
  isOpen?: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  className?: string;
}

const options = [
  {
    value: "ADMIN",
    label: "Administrateur - Accès complet",
    disabled: false,
  },
  {
    value: "MODERATOR",
    label: "Modérateur - Gestion d'un groupe d'utilisteurs",
    disabled: false,
  },
  {
    value: "USER",
    label: "Utilisateur - Accès limité",
    disabled: false,
  },
  // {
  //   value: "OWNER",
  //   label: "Propriétaire - Propriétaire",
  // },
];

const InviteUser = ({
  isOpen,
  onClose,
  onSuccess,
  className,
}: InviteUserProps) => {
  const [isOpenMenuRole, setIsOpenMenuRole] = useState(false);
  const [isOpenMenuAddTo, setIsOpenMenuAddTo] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  //const [selectedValueRole, setSelectedValueRole] = useState("Administrateur");
  const [selectedValueRole, setSelectedValueRole] = useState("ADMIN");
  const [selectedGlowaves, setSelectedGlowaves] = useState<string[]>([]);
  const [selectedGlowaveNames, setSelectedGlowaveNames] = useState<string[]>(
    [],
  );
  const [listAddTo, setListAddTo] = useState([
    { value: "None", label: "Aucun" },
  ]);

  const handleError = useHandleError();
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

  // Map role value to display label
  const getRoleLabel = (roleValue: string) => {
    const roleMap: Record<string, string> = {
      ADMIN: "Administrateur",
      MODERATOR: "Modérateur",
      USER: "Utilisateur",
      OWNER: "Administrateur",
      SUPER_ADMIN: "Administrateur",
    };
    return roleMap[roleValue] || roleValue;
  };

  // get team glowaves (select)
  useEffect(() => {
    const fetchTeamGlowaves = async () => {
      try {
        const res = await TeamActions.GetTeamGlowaves();
        const glowaveOptions = [
          { value: "None", label: "Aucun" },
          ...(res?.payload || []).map((glowave) => ({
            value: glowave._id,
            label: glowave.name,
          })),
        ];
        setListAddTo(glowaveOptions);
      } catch (error) {
        handleError(error);
      }
    };

    if (isOpen) {
      fetchTeamGlowaves();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleOpenMenuAddTo = () => {
    setIsOpenMenuAddTo(true);
  };

  const handleSelectRole = (value: string) => {
    setSelectedValueRole(value);
    setIsOpenMenuRole(false);
  };

  const handleSelectAddTo = (
    e: React.MouseEvent<HTMLSpanElement>,
    value: string,
  ) => {
    e.stopPropagation();

    if (value === "None") {
      setSelectedGlowaves([]);
      setSelectedGlowaveNames([]);
      return;
    }

    setSelectedGlowaves((prev) => {
      const updatedGlowaveIds = addOrRemoveStringArray(prev, value);
      const updatedGlowaveLabels = listAddTo
        .filter(
          (option) =>
            updatedGlowaveIds.includes(option.value) && option.value !== "None",
        )
        .map((option) => option.label);

      setSelectedGlowaveNames(updatedGlowaveLabels);
      return updatedGlowaveIds;
    });
  };

  const resetForm = () => {
    reset();
    setSelectedValueRole("ADMIN");
    setSelectedGlowaves([]);
    setSelectedGlowaveNames([]);
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  const onSubmit = async (data: InviteUserFormValues) => {
    try {
      const inviteData: InviteMembersRequest = {
        email: data.email,
        role: selectedValueRole,
        glowaves: selectedGlowaves,
      };

      await TeamActions.InviteMember(inviteData);

      toast.success("L'utilisateur a été invité avec succès !");

      resetForm();
      onSuccess?.();
      onClose();
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <>
      <Overlay
        isOpen={isOpen as boolean}
        onClose={() => {
          handleCancel();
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
                className="mt-[1px] cursor-pointer"
                onClick={() => setIsPopupVisible(true)}
              />
            </div>

            <DropdownOption
              isOpen={isOpenMenuRole}
              setIsOpen={setIsOpenMenuRole}
              options={options || []}
              selectedValue={getRoleLabel(selectedValueRole)}
              handleSelect={handleSelectRole}
              className="w-full bg-midnightPlum"
              classNameContent="w-[var(--radix-popover-trigger-width)]"
            />
          </div>

          <div className="mt-3 space-y-[1px]">
            <BaseLabel title="Ajouter à une GloWave" />

            <div className="relative">
              <SelectMenu
                selectedValue={
                  selectedGlowaveNames.length === 0
                    ? "Aucun"
                    : selectedGlowaveNames.length === 1
                      ? selectedGlowaveNames[0]
                      : `${selectedGlowaveNames.length} GloWaves sélectionnées`
                }
                onOpen={handleOpenMenuAddTo}
                className={cn(
                  "input-gradient input-border w-full border",
                  isOpenMenuAddTo && "pointer-events-none",
                )}
              />

              <DropdownAddTo
                isOpen={isOpenMenuAddTo}
                onClose={() => setIsOpenMenuAddTo(false)}
                options={listAddTo || []}
                selectedValues={selectedGlowaves}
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

      {isPopupVisible && (
        <div
          className="fixed inset-0 z-50"
          onClick={() => setIsPopupVisible(false)}
        >
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            onClick={(e) => e.stopPropagation()}
          >
            <RoleInfoCard onClose={() => setIsPopupVisible(false)} />
          </div>
        </div>
      )}
    </>
  );
};

export default InviteUser;
