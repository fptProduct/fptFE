export function getColorScheme(backgroundColor: string) {
  const normalized = (backgroundColor || "").toUpperCase();
  const isDarkBg = normalized === "BLACK";

  return {
    isDarkBg,
    textMain: isDarkBg ? "text-white" : "text-black",
    textLight: isDarkBg ? "text-lavenderGray" : "text-blackViolet",
    textSecondary: isDarkBg ? "text-gray-200" : "text-gray-500",
    btnBg: isDarkBg ? "bg-[#FFFFFF1A]" : "bg-[#0A001A1A]",
    avatarBg: isDarkBg ? "bg-[#FFFFFF0A]" : "bg-[#0A001A0A]",
    btnLightBg: isDarkBg ? "bg-white/10" : "bg-darkTranslucen",
    btnDarkBg: isDarkBg ? "bg-borderImg backdrop-blur-md" : "bg-black",
    borderDark: isDarkBg ? "border-white/10" : "border-gray-300",
  };
}
