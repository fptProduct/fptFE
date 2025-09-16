export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);

  const optionsDate: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  };

  const optionsTime: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  const formattedDate = date.toLocaleDateString("fr-FR", optionsDate);
  const formattedTime = date
    .toLocaleTimeString("fr-FR", optionsTime)
    .replace(":", "h");

  return `${formattedDate} à ${formattedTime}`;
}
