import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Cheveron from "@/assets/chevron-icon.svg";
import Close from "@/assets/Close.svg";
import Commander from "@/assets/Commender.svg";
import Delete from "@/assets/Delete.svg";
import Dulicate from "@/assets/Dulicate.svg";
import Eye from "@/assets/eye-icon.svg";
import Member from "@/assets/Members.svg";
import Pen from "@/assets/pen-icon.svg";
import { cn } from "@/lib/utils";

interface SelectsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const SelectsDropdown = ({ isOpen, onClose }: SelectsDropdownProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 200); // Match this with your transition duration
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isVisible) return null;

  const menuItems = [
    {
      label: "Sélectionner",
      icon: Cheveron,
      to: "#",
      isSelectionner: true,
    },
    {
      label: "Modifier l'application",
      icon: Pen,
      to: "#",
    },
    {
      label: "Voir l'application",
      icon: Eye,
      to: "#",
    },
    {
      label: "Gestion utilisateur",
      icon: Member,
      to: "#",
    },
    {
      label: "Commander une carte PVC",
      icon: Commander,
      to: "#",
    },
    {
      label: "Dupliquer l'application",
      icon: Dulicate,
      to: "#",
    },
    {
      label: "Supprimer l'application",
      icon: Delete,
      to: "#",
    },
    {
      label: "Mettre hors ligne",
      icon: Close,
      to: "#",
    },
  ];

  return (
    <>
      {/* Overlay to handle click outside */}
      <div
        className={cn(
          "fixed inset-0 z-40 transition-opacity duration-200",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />

      {/* Dropdown menu */}
      <div
        className={cn(
          "absolute right-0 top-4 z-50 flex flex-col gap-2 rounded-xl bg-GunmetalGray/30 p-2 backdrop-blur-md",
          "w-full overflow-hidden rounded-xl border border-white/10",
          "transition-all duration-200 ease-in-out",
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
        )}
      >
        <div className="relative">
          {/* Background with blur effect */}
          <div className="absolute inset-0" />

          {/* Menu items */}
          <div className="relative flex flex-col space-y-3 px-4 py-2.5">
            {menuItems.map((item) => (
              <div key={item.label} className="group transition-colors">
                {item.isSelectionner ? (
                  // button sélectionner
                  <button
                    className="flex w-full items-center justify-between text-sm text-white/50"
                    onClick={onClose}
                  >
                    {item.label}
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="size-4 rotate-90"
                    />
                  </button>
                ) : (
                  // Link Page
                  <Link
                    to={item.to}
                    className="flex size-full items-center justify-between text-sm text-white"
                  >
                    {item.label}
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="size-4 brightness-0 invert"
                    />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SelectsDropdown;
