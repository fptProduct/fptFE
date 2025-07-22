import React from "react";

interface HeaderSignupProps {
  email?: string;
}

const HeaderSignup = ({ email = "mail@domaine.com" }: HeaderSignupProps) => {
  return (
    <header className="flex items-center justify-between md:p-4 p-2 md:border-none border-b border-[#2D2B33]">
      <div className="flex items-center gap-2">
        <img src="/src/assets/mask.svg" className="h-6" alt="" />
        <span className="text-sm text-[#9D96B0]">{email}</span>
      </div>
      <div className="flex-center gap-2">
        <button className="text-sm text-[#9D96B0] hover:text-white transition-colors">
          Se déconnecter
        </button>
      </div>
    </header>
  );
};

export default HeaderSignup;