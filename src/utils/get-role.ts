// export const USER_ROLES = {
//   USER: "user",
//   SALE: "sale",
//   SUPER_ADMIN: "superAdmin",
// } as const;

// export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];
// export const getValidatedUserRole = (): UserRole => {
//   const role = localStorage.getItem("fakeRole");
//   if (
//     role === USER_ROLES.SALE ||
//     role === USER_ROLES.USER ||
//     role === USER_ROLES.SUPER_ADMIN
//   ) {
//     return role;
//   }

//   // Default to "user"
//   localStorage.setItem("fakeRole", USER_ROLES.USER);
//   return USER_ROLES.USER;
// };
