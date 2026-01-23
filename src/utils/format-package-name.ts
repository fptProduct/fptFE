export const formatPackageName = (
  tier?: "FREE" | "BASIC" | "PREMIUM" | null,
): string => {
  switch (tier) {
    case "FREE":
      return "Free";
    case "BASIC":
      return "Basic";
    case "PREMIUM":
      return "Premium";
    default:
      return "Free";
  }
};
