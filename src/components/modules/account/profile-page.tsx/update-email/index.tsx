import { cn } from "@/lib/utils";

import ConfirmEmail from "./confirm-email";
import ConfirmPassword from "./confirm-password";

interface UpdateEmailProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  isCheckPassword: boolean;
  setIsCheckPassword: (value: boolean) => void;
}

const UpdateEmail = ({
  isOpen,
  onClose,
  className = "",
  isCheckPassword,
  setIsCheckPassword,
}: UpdateEmailProps) => {
  return (
    <div
      className={cn(
        "background-calendar input-border filter-blur w-[356px] rounded-xl p-5 transition-all duration-300 ease-in-out sm:w-[440px]",
        className,
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      {isCheckPassword ? (
        <ConfirmEmail onClose={onClose} />
      ) : (
        <>
          <ConfirmPassword
            isOpenPassword={isOpen}
            setIsCheckPassword={setIsCheckPassword}
            onClose={onClose}
          />
        </>
      )}
    </div>
  );
};

export default UpdateEmail;
