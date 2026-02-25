import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import debounce from "lodash/debounce";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";
import Pagination from "@/components/common/pagination";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import useLockScroll from "@/hooks/use-lock-scroll";
import { useMembershipStore } from "@/services/membership/stores";
import { TeamActions } from "@/services/team/actions";

import NavBar from "../_components/navbar";

import InviteUser from "./invite-user";
import MemberCard from "./member-card";
import RoleInfoCard from "./role-info-card";

interface MemberItem {
  avatar: string;
  name: string;
  email: string;
  code: string;
  memberId: string;
  role: string;
}

const LIMIT = 6;

const options = [
  { value: "ADMIN", label: "Administrateur - Accès complet" },
  {
    value: "MODERATOR",
    label: "Modérateur - Gestion d'un groupe d'utilisteurs",
  },
  { value: "USER", label: "Utilisateur - Accès limité" },
];

const Members = () => {
  const { control } = useForm<{ search: string }>({
    defaultValues: { search: "" },
  });
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [isOpenInvite, setIsOpenInvite] = useState(false);
  const [members, setMembers] = useState<MemberItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [popupPosition, setPopupPosition] = useState({
    top: 0,
    left: 0,
    maxHeight: 400,
    isMobile: false,
  });
  const roleTriggerRef = useRef<HTMLDivElement>(null);

  // Pagination states
  const [paginationState, setPaginationState] = useState({
    currentPage: 1,
    totalPages: 1,
    searchQuery: "",
  });

  const { tier } = useMembershipStore();
  const handleError = useHandleError();

  const handleIconClick = () => {
    const el = roleTriggerRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const padding = 16;
      const maxPopupHeight =
        typeof window !== "undefined" ? window.innerHeight - padding * 2 : 400;
      setPopupPosition({
        top: rect.bottom + 8,
        left: isMobile ? padding : rect.left,
        maxHeight: maxPopupHeight,
        isMobile,
      });
    }
    setIsPopupVisible(true);
  };

  useLockScroll(isOpenInvite || isPopupVisible);

  const onAddInviteMember = () => {
    if (tier === "FREE") {
      toast.error(
        "Votre forfait Free ne permet pas d'inviter des utilisateurs. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      return;
    }
    setIsOpenInvite(true);
  };

  // fetch members
  const fetchMembers = async (q?: string, page: number = 1) => {
    try {
      setIsLoading(true);
      const res = await TeamActions.GetTeamMembers({
        glowave: undefined,
        purpose: undefined,
        q: q,
        page: page,
        limit: LIMIT,
      });

      const mapped: MemberItem[] = (res?.payload.data || []).map((m) => ({
        avatar: "/assets/avatar.png",
        name: `${m.user.firstName} ${m.user.lastName}`.trim(),
        email: m.user.email,
        code: m.user.userId,
        memberId: m._id,
        role: m.role,
      }));

      setMembers(mapped);
      setPaginationState((prev) => ({
        ...prev,
        totalPages: Math.ceil((res?.payload.total || 0) / LIMIT),
      }));
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (tier === "FREE" || tier === null) return;
    fetchMembers(paginationState.searchQuery, paginationState.currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paginationState.currentPage, paginationState.searchQuery, tier]);

  // debounce search
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setPaginationState((prev) => ({
          ...prev,
          searchQuery: value,
          currentPage: 1,
        }));
      }, 400),
    [],
  );

  // Handle page change
  const handlePageChange = (page: number) => {
    setPaginationState((prev) => ({ ...prev, currentPage: page }));
  };

  return (
    <div className="">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex flex-1 items-center justify-between">
          <div className="group relative flex cursor-pointer">
            <p className="text-2xl font-semibold lg:text-lg">Membres</p>
            <p className="mt-[1px] text-base font-medium md:text-xs">?</p>
            <p className="input-border background-calendar filter-blur absolute left-0 top-full z-[100] hidden w-max max-w-[min(320px,calc(100vw-2rem))] translate-x-0 break-all rounded-xl border p-[10px] text-left text-sm font-medium text-white group-hover:block md:left-1/2 md:max-w-[320px] md:-translate-x-1/2">
              Gérez les membres de votre interface de gestion en toute
              simplicité. Ajoutez de nouveaux utilisateurs, attribuez-leur un
              rôle (admin, modérateur ou utilisateur) et contrôlez facilement
              leurs accès.
            </p>
          </div>
          <CommonButton
            variant="primary"
            className="h-[38px] lg:hidden"
            classNameContent="gap-1"
            onClick={onAddInviteMember}
          >
            <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
            <span className="text-base">Inviter</span>
          </CommonButton>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[560px] px-4 pb-5 pt-8 md:px-0">
        <div className="flex items-center justify-between">
          <div ref={roleTriggerRef} className="flex flex-1 items-center gap-1">
            <p className="text-base font-semibold">Gestion des rôles</p>
            <AppIcon
              src="/assets/question-mark-icon.svg#id"
              width={12}
              height={12}
              className="mt-[1px] cursor-pointer"
              onClick={handleIconClick}
            />
          </div>
          <div className="flex flex-1 items-center justify-end gap-2">
            <Controller
              control={control}
              name="search"
              render={({ field }) => (
                <BaseInput
                  {...field}
                  className="h-[33px] w-full rounded-xl lg:w-[129px]"
                  classNameInput="pr-[34px]"
                  placeholder="Rechercher"
                  onChange={(e) => {
                    field.onChange(e);
                    debouncedSearch(e.target.value);
                  }}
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
              onClick={onAddInviteMember}
            >
              <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
              <span className="text-base">Inviter</span>
            </CommonButton>
          </div>
        </div>

        <div className="mt-[30px] space-y-3 pb-16 lg:pb-0">
          {tier === "FREE" ? (
            <p className="py-6 text-center text-sm font-medium text-lavenderGray">
              Votre forfait gratuit ne vous permet pas de consulter la liste des
              membres de l'équipe. Veuillez passer à un forfait supérieur pour
              utiliser cette fonctionnalité.
            </p>
          ) : isLoading ? (
            <Loading className="py-6" />
          ) : members.length === 0 ? (
            <p className="py-6 text-center text-sm font-medium text-lavenderGray">
              Aucun membre trouvé.
            </p>
          ) : (
            <>
              {members.map((member) => (
                <MemberCard
                  key={member.code}
                  {...member}
                  options={options}
                  onDeleteSuccess={() => {
                    fetchMembers(paginationState.searchQuery, 1);
                    setPaginationState((prev) => ({
                      ...prev,
                      currentPage: 1,
                    }));
                  }}
                />
              ))}

              {/* Pagination */}
              {paginationState.totalPages > 1 && (
                <div className="mt-6 flex flex-col items-center gap-4">
                  <Pagination
                    currentPage={paginationState.currentPage}
                    totalPages={paginationState.totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          )}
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
        onSuccess={() =>
          fetchMembers(paginationState.searchQuery, paginationState.currentPage)
        }
      />

      {isPopupVisible && (
        <div
          className="z-4 fixed inset-0"
          onClick={() => setIsPopupVisible(false)}
        >
          <div
            className="fixed w-[460px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-xl"
            style={{
              top: popupPosition.top,
              left: popupPosition.left,
              maxHeight: popupPosition.maxHeight,
              ...(popupPosition.isMobile
                ? { right: 16, left: 16, width: "auto" }
                : {}),
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <RoleInfoCard onClose={() => setIsPopupVisible(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Members;
