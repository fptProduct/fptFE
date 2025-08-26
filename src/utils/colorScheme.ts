export function getColorScheme(backgroundColor: string) {
  const normalized = (backgroundColor || "").toUpperCase();
  const isDarkBg = normalized === "BLACK";

  return {
    isDarkBg,
    textMain: isDarkBg ? "text-white" : "text-black",
    textSecondary: isDarkBg ? "text-gray-200" : "text-gray-500",
    btnBg: isDarkBg ? "bg-white/10" : "bg-gray-100",
    btnLightBg: isDarkBg ? "bg-white/10" : "bg-darkTranslucen",
    btnDarkBg: isDarkBg ? "bg-borderImg" : "bg-black",
    borderDark: isDarkBg ? "border-white/10" : "border-gray-300",
  };
}
