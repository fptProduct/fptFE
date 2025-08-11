export type UserRole = "user" | "sell";

export const getValidatedUserRole = (): UserRole => {
  const role = localStorage.getItem("fakeRole")?.toLowerCase();
  if (role === "sell" || role === "user") {
    return role;
  }

  // Nếu không hợp lệ, set lại "user"
  localStorage.setItem("fakeRole", "user");
  return "user";
};
