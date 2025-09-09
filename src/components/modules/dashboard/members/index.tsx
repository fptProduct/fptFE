import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import useLockScroll from "@/hooks/use-lock-scroll";
import { TeamActions } from "@/services/team/actions";

import NavBar from "../_components/navbar";

import InviteUser from "./invite-user";
import MemberCard from "./member-card";

interface MemberItem {
  avatar: string;
  name: string;
  email: string;
  code: string;
  memberId: string;
  role: string;
}

const options = [
  //{ value: "Administrateur", label: "Administrateur - Accès complet" },
  { value: "ADMIN", label: "Administrateur - Accès complet" },
  {
    //value: "Modérateur",
    //label: "Modérateur - Gestion d’un groupe d’utilisteurs",
    value: "MODERATOR",
    label: "Modérateur - Gestion d'un groupe d'utilisteurs",
  },
  //{ value: "Utilisateur", label: "Utilisateur - Accès limité" },
  { value: "USER", label: "Utilisateur - Accès limité" },
  { value: "OWNER", label: " Propriétaire - Propriétaire" },
];

const Members = () => {
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [isOpenInvite, setIsOpenInvite] = useState(false);
  const [members, setMembers] = useState<MemberItem[]>([]);
  const handleError = useHandleError();

  useLockScroll(isOpenInvite);

  // fetch members
  const fetchMembers = async () => {
    try {
      const res = await TeamActions.GetTeamMembers();
      const mapped: MemberItem[] = (res?.payload || []).map((m) => ({
        avatar: "/assets/avatar.png",
        name: `${m.user.firstName} ${m.user.lastName}`.trim(),
        email: m.user.email,
        code: m.user.userId,
        memberId: m._id,
        role: m.role,
      }));
      setMembers(mapped);
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    fetchMembers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex flex-1 items-center justify-between">
          <div className="flex">
            <p className="text-2xl font-semibold lg:text-lg">Membres</p>
            <p className="mt-[1px] text-base font-medium md:text-xs">?</p>
          </div>
          <CommonButton
            variant="primary"
            className="h-[38px] lg:hidden"
            classNameContent="gap-1"
            onClick={() => setIsOpenInvite(true)}
          >
            <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
            <span className="text-base">Inviter</span>
          </CommonButton>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[560px] px-4 pb-5 pt-8 md:px-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-1 items-center gap-1">
            <p className="text-base font-semibold">Gestion des rôles</p>
            <AppIcon
              src="/assets/question-mark-icon.svg#id"
              width={12}
              height={12}
              className="mt-[1px]"
            />
          </div>
          <div className="flex flex-1 items-center gap-2">
            <Controller
              control={control}
              name="search"
              render={({ field }) => (
                <BaseInput
                  {...field}
                  className="h-[33px] w-full rounded-xl lg:w-[129px]"
                  placeholder="Rechercher"
                  icon={
                    <AppIcon
                      src="/assets/search-icon.svg#id"
                      width={18}
                      height={18}
                    />
                  }
                />
              )}
            />
            <CommonButton
              variant="primary"
              className="hidden h-[38px] lg:block"
              classNameContent="gap-1"
              onClick={() => setIsOpenInvite(true)}
            >
              <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
              <span className="text-base">Inviter</span>
            </CommonButton>
          </div>
        </div>

        <div className="mt-[30px] space-y-3 pb-16 lg:pb-0">
          {members.map((member) => (
            <MemberCard
              key={member.code}
              {...member}
              options={options}
              onDeleteSuccess={fetchMembers}
            />
          ))}
        </div>
      </div>
      <Overlay
        isOpen={isOpenInvite}
        onClose={() => setIsOpenInvite(false)}
        className="z-30"
      />
      <InviteUser
        className="fixed left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out"
        isOpen={isOpenInvite}
        onClose={() => setIsOpenInvite(false)}
        onSuccess={fetchMembers}
      />
    </div>
  );
};

export default Members;
