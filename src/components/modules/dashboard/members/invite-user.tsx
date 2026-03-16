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
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { GlowaveActions } from "@/services/glowave/actions";
import { GlowaveWithTemplate } from "@/services/glowave/types";
import { TeamActions } from "@/services/team/actions";
import { InviteMembersRequest } from "@/services/team/types";

import SelectButton from "../_components/select-button";
import SelectGlowave from "../notification-push-page/select-glowave";

import DropdownOption from "./dropdown-option";
import RoleInfoCard from "./role-info-card";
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
  const [openSelect, setOpenSelect] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  //const [selectedValueRole, setSelectedValueRole] = useState("Administrateur");
  const [selectedValueRole, setSelectedValueRole] = useState("ADMIN");
  const [attached, setAttached] = useState<GlowaveWithTemplate[]>([]);
  const [selectedAttached, setSelectedAttached] = useState<string[]>([]);

  const handleError = useHandleError();
  useLockScroll(openSelect);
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

  // get glowaves with template (select)
  useEffect(() => {
    const fetchAttached = async () => {
      try {
        const res = await GlowaveActions.GetGlowaveWithTemplate();
        setAttached(res.payload);

        // Initialize with all glowaves selected
        const allIds: string[] = [];
        res.payload.forEach((item) => {
          if (item.glowaves && item.glowaves.length > 0) {
            item.glowaves.forEach((child) => allIds.push(child.id));
          } else {
            allIds.push(item.id);
          }
        });
        setSelectedAttached(allIds);
      } catch (error) {
        handleError(error);
      }
    };

    if (isOpen) {
      fetchAttached();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleSelectRole = (value: string) => {
    setSelectedValueRole(value);
    setIsOpenMenuRole(false);
  };

  const getSelectedAttachedDisplayText = () => {
    if (selectedAttached.length === 0) {
      return "Aucun";
    }

    // Calculate total selectable glowaves (including children in templates)
    const totalSelectable = attached.reduce((total, item) => {
      if (item.glowaves && item.glowaves.length > 0) {
        return total + item.glowaves.length;
      }
      return total + 1;
    }, 0);

    if (selectedAttached.length === totalSelectable && totalSelectable > 0) {
      return "Tout";
    }

    return `${selectedAttached.length} GloWave ${selectedAttached.length === 1 ? "Profile" : "Profiles"} sélectionnées`;
  };

  const resetForm = () => {
    reset();
    setSelectedValueRole("ADMIN");
    // Reset to all selected if attached data is available
    if (attached.length > 0) {
      const allIds: string[] = [];
      attached.forEach((item) => {
        if (item.glowaves && item.glowaves.length > 0) {
          item.glowaves.forEach((child) => allIds.push(child.id));
        } else {
          allIds.push(item.id);
        }
      });
      setSelectedAttached(allIds);
    } else {
      setSelectedAttached([]);
    }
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
        glowaves: selectedAttached,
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

          <div className="relative mt-3 space-y-[1px]">
            <BaseLabel title="GloWave Profile rattachée(s)" />
            <SelectButton
              title={getSelectedAttachedDisplayText()}
              onClick={() => {
                setOpenSelect(true);
              }}
              className={cn(openSelect && "pointer-events-none")}
            />
            {openSelect && (
              <div className="top-30 absolute z-50 w-full rounded-xl bg-midnightPlum">
                <SelectGlowave
                  attached={attached}
                  initialSelectedIds={selectedAttached}
                  isOpen={openSelect}
                  setSelectedAttached={setSelectedAttached}
                  onClose={() => setOpenSelect(false)}
                />
              </div>
            )}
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
