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

  return `${formattedDate} ${formattedTime}`;
}

export function timeAgo(isoString: string) {
  const past = new Date(isoString);

  if (isNaN(past.getTime())) {
    return "";
  }

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "always" });

  const divisions: { amount: number; name: Intl.RelativeTimeFormatUnit }[] = [
    { amount: 60, name: "second" },
    { amount: 60, name: "minute" },
    { amount: 24, name: "hour" },
    { amount: 30, name: "day" },
    { amount: 12, name: "month" },
  ];

  let duration = diffInSeconds;
  for (let i = 0; i < divisions.length; i++) {
    if (Math.abs(duration) < divisions[i].amount) {
      return rtf.format(-duration, divisions[i].name);
    }
    duration = Math.floor(duration / divisions[i].amount);
  }

  return rtf.format(-duration, "year");
}

export function toYearMonthDay(isoString: string): string {
  const date = new Date(isoString);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function toDayMonthYear(isoString: string): string {
  const date = new Date(isoString);
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export const getLastThirtyDaysRange = () => {
  const end = new Date();
  const start = new Date(end);
  start.setDate(end.getDate() - 29);
  return {
    startAt: toYearMonthDay(start.toISOString()),
    endAt: toYearMonthDay(end.toISOString()),
  } as const;
};

export const getLastSevenDaysRange = () => {
  const end = new Date();
  const start = new Date(end);
  start.setDate(end.getDate() - 6);
  return {
    startAt: toYearMonthDay(start.toISOString()),
    endAt: toYearMonthDay(end.toISOString()),
  } as const;
};

export const convertDateFormat = (isoString: string) => {
  const date = new Date(isoString);

  return date.toLocaleString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const formatExpiredDate = (
  dateString: string | null | undefined,
): string => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "";
  const formatted = date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  // Capitalize first letter
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

export function getCurrentDate(): string {
  const date = new Date();
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
