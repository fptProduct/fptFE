import { useUserStores } from "@/services/user/stores";

interface LockStates {
  avatar?: boolean;
  title?: boolean;
  bio?: boolean;
  social?: boolean;
  color?: boolean;
  preview?: boolean;
  widgets?: boolean;
  contact?: boolean;
}

export const useFieldDisabled = (lockStates: LockStates) => {
  const { user } = useUserStores();

  const isUser = user?.role?.toLowerCase() === "user";

  // Disable all locked fields if user is "user"
  const isFieldDisabled = (field: keyof LockStates) => {
    return isUser && (lockStates[field] ?? false);
  };

  // User is not allowed to manipulate lock/unlock icon
  const isLockIconDisabled = isUser;

  return {
    isFieldDisabled,
    isLockIconDisabled,
    isUser,
  };
};
