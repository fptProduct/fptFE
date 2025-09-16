import { cn } from "@/lib/utils";

import ConfirmEmail from "./confirm-email";

interface UpdateEmailProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  fetchGetUser: () => Promise<void>;
}

const UpdateEmail = ({
  isOpen,
  onClose,
  className = "",
  fetchGetUser,
}: UpdateEmailProps) => {
  return (
    <div
      className={cn(
        "background-calendar input-border filter-blur w-[356px] rounded-xl p-5 transition-all duration-300 ease-in-out sm:w-[440px]",
        className,
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <ConfirmEmail
        isOpen={isOpen}
        onClose={onClose}
        fetchGetUser={fetchGetUser}
      />
    </div>
  );
};

export default UpdateEmail;
