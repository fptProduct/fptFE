import Burger from "@/assets/burger.svg";
import { cn } from "@/lib/utils";

import "@/index.css";

interface NavBarProps {
  onToggle: (isCollapsed: boolean) => void;
  isCollapsed: boolean;
  children?: React.ReactNode;
  className?: string;
}

const NavBar = ({
  onToggle,
  isCollapsed,
  children,
  className,
}: NavBarProps) => {
  return (
    <div
      className={cn(
        "fixed top-0 z-20 flex h-[72px] items-center gap-3 border-b border-GunmetalGray bg-deepPurple/95 px-3 backdrop-blur-md transition-all duration-200",
        // Desktop width
        isCollapsed
          ? "lg:right-0 lg:w-[calc(100%-var(--sidebar-collapsed-width))]"
          : "lg:right-0 lg:w-[calc(100%-var(--sidebar-full-width))]",
        // Mobile/Tablet width
        "right-0 w-full",
        className,
      )}
    >
      <img
        src={Burger}
        alt="Burger"
        className={cn(
          "hidden cursor-pointer transition-transform duration-200 md:block",
          isCollapsed && "rotate-180",
        )}
        onClick={() => onToggle(!isCollapsed)}
      />
      {children}
    </div>
  );
};

export default NavBar;
