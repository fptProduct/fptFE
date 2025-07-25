import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function cardExpiryVal(value: string) {
  value = value.replace(/\s/g, "");
  const [rawMonth, rawYear] = value.split("/", 2);

  let year = rawYear;
  if ((year?.length ?? 0) === 2 && /^\d+$/.test(year)) {
    const prefix = new Date().getFullYear().toString().slice(0, 2);
    year = prefix + year;
  }

  const parsedMonth = parseInt(rawMonth ?? "", 10);
  const parsedYear = parseInt(year ?? "", 10);

  return {
    month: parsedMonth,
    year: parsedYear,
  };
}
