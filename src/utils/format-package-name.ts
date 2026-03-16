export const formatPackageName = (
  tier?: "FREE" | "BASIC" | "PREMIUM" | null,
): string => {
  switch (tier) {
    case "FREE":
      return "Free";
    case "BASIC":
      return "Pro";
    case "PREMIUM":
      return "Business";
    default:
      return "Free";
  }
};
