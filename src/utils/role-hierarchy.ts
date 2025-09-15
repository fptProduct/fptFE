export type TeamRole = "ADMIN" | "MODERATOR" | "USER" | "OWNER" | "SUPER_ADMIN";
import { useUserStores } from "@/services/user/stores";

export const ROLE_HIERARCHY: TeamRole[] = [
  "OWNER",
  "SUPER_ADMIN",
  "ADMIN",
  "MODERATOR",
  "USER",
];

// roles have the highest privileges (the same privileges)
export const HIGH_PRIVILEGE_ROLES: TeamRole[] = [
  "OWNER",
  "SUPER_ADMIN",
  "ADMIN",
];

export const getRoleLevel = (role: TeamRole): number => {
  // OWNER, SUPER_ADMIN, ADMIN
  if (HIGH_PRIVILEGE_ROLES.includes(role)) {
    return 0;
  }

  // MODERATOR
  if (role === "MODERATOR") {
    return 1;
  }

  // USER
  if (role === "USER") {
    return 2;
  }

  return ROLE_HIERARCHY.indexOf(role);
};

export const hasRoleAccess = (
  currentUserRole: TeamRole,
  targetRole: TeamRole,
): boolean => {
  const currentLevel = getRoleLevel(currentUserRole);
  const targetLevel = getRoleLevel(targetRole);

  return currentLevel <= targetLevel;
};

export const canChangeMemberRole = (
  currentUserRole: TeamRole,
  targetMemberRole: TeamRole,
): boolean => {
  // OWNER, SUPER_ADMIN, ADMIN can change all roles
  if (HIGH_PRIVILEGE_ROLES.includes(currentUserRole)) {
    return true;
  }

  // MODERATOR can change role equal or lower (MODERATOR, USER)
  if (currentUserRole === "MODERATOR") {
    const currentLevel = getRoleLevel(currentUserRole);
    const targetLevel = getRoleLevel(targetMemberRole);
    return currentLevel <= targetLevel;
  }

  // USER can't change role
  if (currentUserRole === "USER") {
    return false;
  }

  return false;
};

// Disable if role of currentUserRole is lower than optionRole
export const isRoleOptionDisabled = (
  optionRole: TeamRole,
  currentUserRole: TeamRole,
): boolean => {
  return !hasRoleAccess(currentUserRole, optionRole);
};

export const getCurrentUserTeamRole = (): TeamRole => {
  // Get role from API (user store)
  const { user } = useUserStores.getState();
  const apiRole = (user?.role as TeamRole | undefined) || undefined;

  if (
    apiRole === "OWNER" ||
    apiRole === "SUPER_ADMIN" ||
    apiRole === "ADMIN" ||
    apiRole === "MODERATOR" ||
    apiRole === "USER"
  ) {
    return apiRole;
  }

  return "USER";
};
