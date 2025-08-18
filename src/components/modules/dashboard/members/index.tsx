import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useLockScroll from "@/hooks/use-lock-scroll";

import NavBar from "../_components/navbar";

import InviteUser from "./invite-user";
import MemberCard from "./member-card";

interface MemberCard {
  avatar: string;
  name: string;
  email: string;
  code: string;
}

const options = [
  { value: "Administrateur", label: "Administrateur - Accès complet" },
  {
    value: "Modérateur",
    label: "Modérateur - Gestion d’un groupe d’utilisteurs",
  },
  { value: "Utilisateur", label: "Utilisateur - Accès limité" },
];

const members: MemberCard[] = [
  {
    avatar: "/assets/avatar.png",
    name: "Stéphane Miralles",
    email: "s.miralles@anfci.fr",
    code: "GW-846964268",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Alexandre Moinereau",
    email: "a.moinereau@anfci.fr",
    code: "GW-846964268-U1",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Alexis Boutonnet",
    email: "a;boutonnet@anfci.fr",
    code: "GW-846964268-U2",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Aurélien Lafont",
    email: "a.lafont@anfci.fr",
    code: "GW-846964268-U3",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Laura Combe",
    email: "l.combe@anfci.fr",
    code: "GW-846964268-U4",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Laura Combe",
    email: "l.combe@anfci.fr",
    code: "GW-846964268-U4",
  },
  {
    avatar: "/assets/avatar.png",
    name: "Laura Combe",
    email: "l.combe@anfci.fr",
    code: "GW-846964268-U4",
  },
];

const Members = () => {
  const { control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [isOpenInvite, setIsOpenInvite] = useState(false);

  useLockScroll(isOpenInvite);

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
          {members.map((member, index) => (
            <MemberCard key={index} {...member} options={options} />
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
      />
    </div>
  );
};

export default Members;
