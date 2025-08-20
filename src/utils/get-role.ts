export type UserRole = "user" | "sale" | "superAdmin";

export const getValidatedUserRole = (): UserRole => {
  const role = localStorage.getItem("fakeRole");
  if (role === "sale" || role === "user" || role === "superAdmin") {
    return role;
  }

  // Default to "user"
  localStorage.setItem("fakeRole", "user");
  return "user";
};
