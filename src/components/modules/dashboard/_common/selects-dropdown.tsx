import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Cheveron from "@/assets/chevron-icon.svg";
import { cn } from "@/lib/utils";

export interface MenuItem {
  label: string;
  icon: string;
  to: string;
  onClick?: () => void;
}

interface SelectsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  buttonLabel?: string;
  items: MenuItem[];
}

const SelectsDropdown = ({
  isOpen,
  onClose,
  buttonLabel = "Sélectionner",
  items,
}: SelectsDropdownProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isVisible) return null;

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
          "absolute right-0 top-0 z-50 flex flex-col gap-2 rounded-xl bg-GunmetalGray/30 backdrop-blur-md",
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
            {/* Button Sélectionner */}
            <button
              className="flex w-full items-center justify-between text-sm text-white/50"
              onClick={onClose}
            >
              {buttonLabel}
              <img
                src={Cheveron}
                alt={buttonLabel}
                className="size-4 rotate-90"
              />
            </button>

            {/* Menu Items */}
            {items.map((item) => (
              <div key={item.label} className="group transition-colors">
                {item.onClick ? (
                  <button
                    onClick={() => {
                      item.onClick?.();
                      onClose();
                    }}
                    className="flex w-full items-center justify-between text-sm text-white"
                  >
                    {item.label}
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="size-4 brightness-0 invert"
                    />
                  </button>
                ) : (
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
