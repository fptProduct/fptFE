import Burger from "@/assets/burger.svg";
import { cn } from "@/lib/utils";

interface NavBarProps {
  onToggle: (isCollapsed: boolean) => void;
  isCollapsed: boolean;
  children?: React.ReactNode;
  className?: string;
  title?: string;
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
        "pagination-background custom-border filter-blur sticky top-0 z-20 flex h-[72px] items-center gap-[10px] border-b px-3 transition-all duration-200",
        className,
      )}
    >
      {/* Burger icon */}
      <img
        src={Burger}
        alt="Burger"
        className={cn(
          "hidden cursor-pointer transition-transform duration-200 lg:block",
          isCollapsed && "rotate-180",
        )}
        onClick={() => onToggle(!isCollapsed)}
      />
      {children}
    </div>
  );
};

export default NavBar;
