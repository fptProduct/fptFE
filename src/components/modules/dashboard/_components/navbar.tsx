import Burger from "@/assets/burger.svg";
import { cn } from "@/lib/utils";

import "@/index.css";

interface NavBarProps {
  onToggle: (isCollapsed: boolean) => void;
  isCollapsed: boolean;
}

const NavBar = ({ onToggle, isCollapsed }: NavBarProps) => {
  return (
    <div
      className={cn(
        "fixed top-0 z-20 flex h-[72px] items-center gap-3 border-b border-gunmetalGray bg-black px-3 transition-all duration-200",
        isCollapsed
          ? "right-0 w-[calc(100%-var(--sidebar-collapsed-width))]"
          : "right-0 w-[calc(100%-var(--sidebar-full-width))]",
      )}
    >
      <img
        src={Burger}
        alt="Burger"
        className={cn(
          "cursor-pointer transition-transform duration-200",
          isCollapsed && "rotate-180",
        )}
        onClick={() => onToggle(!isCollapsed)}
      />
      <p className="text-lg font-semibold">Dashboard</p>
    </div>
  );
};

export default NavBar;
