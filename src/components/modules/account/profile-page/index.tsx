import { useEffect, useState } from "react";

import CommonButton from "@/components/common/button";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";

import { cn } from "@/lib/utils";
import { UserActions } from "@/services/user/actions";
import { IUser } from "@/services/user/types";

import ProfileCard from "./profile-card";
import UpdateEmail from "./update-email";
import UpdatePassword from "./update-password";
import UpdateProfile from "./update-profile";

const ProfilePage = () => {
  const [isOpenProfile, setIsOpenProfile] = useState(false);
  const [isOpenPassword, setIsOpenPassword] = useState(false);
  const [isOpenUpdateEmail, setIsOpenUpdateEmail] = useState(false);
  const [isOpenDelete, setIsOpenDelete] = useState(false);
  const [isCheckPassword, setIsCheckPassword] = useState(false);
  const [user, setUser] = useState<IUser | null>(null);

  const handleDelete = async () => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsOpenDelete(false);
  };

  const handleCloseUpdateEmail = () => {
    setIsOpenUpdateEmail(false);
    setTimeout(() => {
      setIsCheckPassword(false);
    }, 500);
  };

  const fetchGetUser = async () => {
    const res = await UserActions.GetMe();
    setUser(res.payload);
  };

  useEffect(() => {
    fetchGetUser();
  }, []);

  return (
    <div className="mx-auto mt-8 max-w-[560px]">
      <h4 className="text-xl font-semibold">Profil</h4>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-lavenderGray">
          Gérez votre profil
        </p>
        <div className="flex gap-[1px]">
          <span className="text-xs font-medium text-lavenderGray">
            GWC-846964268
          </span>
          <img src="/assets/list-icon.svg" alt="" width={12} height={12} />
        </div>
      </div>

      <div className="mt-[30px] space-y-3">
        <ProfileCard
          title={`${user?.firstName} ${user?.lastName}`}
          desc="Changez votre nom de profil"
          onClick={() => {
            setIsOpenProfile(true);
          }}
        />
        <ProfileCard
          title="s.miralles@anfci.fr"
          desc="Changez votre adresse email"
          onClick={() => setIsOpenUpdateEmail(true)}
        />
        <ProfileCard
          title="Mot de passe"
          desc="Changez votre mot de passe"
          onClick={() => setIsOpenPassword(true)}
        />
      </div>

      <CommonButton
        variant="destructive"
        className="ml-auto mt-[60px] block h-[38px] w-[193px]"
        onClick={() => setIsOpenDelete(true)}
      >
        <span className="text-base leading-none text-blackViolet">
          Supprimer le compte
        </span>
      </CommonButton>
      <>
        <Overlay
          isOpen={isOpenProfile}
          onClose={() => setIsOpenProfile(false)}
        />
        <UpdateProfile
          className="fixed left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
          isOpen={isOpenProfile}
          onClose={() => setIsOpenProfile(false)}
          user={user}
          fetchGetUser={fetchGetUser}
        />
      </>

      <>
        <Overlay
          isOpen={isOpenPassword}
          onClose={() => setIsOpenPassword(false)}
        />
        <UpdatePassword
          className="fixed left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
          isOpen={isOpenPassword}
          onClose={() => setIsOpenPassword(false)}
        />
      </>

      <>
        <Overlay isOpen={isOpenUpdateEmail} onClose={handleCloseUpdateEmail} />
        <UpdateEmail
          className="fixed left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
          isOpen={isOpenUpdateEmail}
          isCheckPassword={isCheckPassword}
          setIsCheckPassword={setIsCheckPassword}
          onClose={handleCloseUpdateEmail}
        />
      </>
      <>
        <Overlay isOpen={isOpenDelete} onClose={() => setIsOpenDelete(false)} />
        <DeleteCard
          className={cn(
            "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
            isOpenDelete ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          title="Supprimer la compte"
          onClose={() => setIsOpenDelete(false)}
          handleDelete={handleDelete}
        />
      </>
    </div>
  );
};

export default ProfilePage;
