import Burger from "@/assets/burger.svg";
import useCheckAdmin from "@/hooks/use-check-admin";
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
  const isAdminMode = useCheckAdmin();
  return (
    <div
      className={cn(
        "pagination-background custom-border sticky z-30 flex h-[72px] items-center gap-[10px] border-b px-3 transition-all duration-200",
        isAdminMode ? "top-[43px]" : "top-0",
        className,
      )}
    >
      {/* Burger icon */}
      <img
        src={Burger}
        alt="Burger"
        className={cn(
          "hidden cursor-pointer transition-transform duration-500 ease-in-out lg:block",
          isCollapsed && "rotate-180",
        )}
        onClick={() => onToggle(!isCollapsed)}
      />
      {children}
    </div>
  );
};

export default NavBar;
