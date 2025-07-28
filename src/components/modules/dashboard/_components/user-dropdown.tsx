import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

interface UserDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserDropdown = ({ isOpen, onClose }: UserDropdownProps) => {
  if (!isOpen) return null;

  const menuItems = [
    {
      label: "Profil",
      to: "#",
      className: "text-white/80",
    },
    {
      label: "Facturation",
      to: "#",
      className: "text-white/80",
    },
    {
      label: "Commande",
      to: "#",
      className: "text-white/80",
    },
    {
      label: "Notifications",
      to: "#",
      className: "text-white/80",
    },
    {
      label: "Se déconnecter",
      to: RouteNames.SignIn,
      className: "text-white/80",
    },
  ];

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />

      <div
        className={cn(
          "absolute top-[calc(100%-25px)] z-50",
          "min-w-[var(--sidebar-full-width)] overflow-hidden rounded-xl border border-white/10",
        )}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gunmetalGray/30 backdrop-blur-md" />
          <div className="relative flex flex-col gap-1 p-2">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm transition-colors hover:bg-lavenderGray/20",
                  item.className,
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default UserDropdown;
