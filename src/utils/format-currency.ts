export const isNotNumeric = (value: unknown): boolean =>
  !value || Number.isNaN(+value);

export const getCeilNumber = (
  number: number | string,
  decimal: number = 10,
): number =>
  isNotNumeric(number) ? 0 : Math.ceil(+number * 10 ** decimal) / 10 ** decimal;

export const getFloorNumber = (
  number: number | string,
  decimal: number = 10,
): number =>
  isNotNumeric(number) || Number.isNaN(+number)
    ? 0
    : Math.floor(+number * 10 ** decimal) / 10 ** decimal;

export const intlNumberFormat = (
  value: number,
  options?: Intl.NumberFormatOptions,
): string => {
  return new Intl.NumberFormat(
    "en-US",
    options || { maximumFractionDigits: 10 },
  ).format(value);
};

export interface FormatCurrencyParams {
  value: number | string;
  currency?: string;
  isPrefix?: boolean;
  isWithoutSpace?: boolean;
  format?: "floor" | "ceil";
  options?: Intl.NumberFormatOptions;
  decimal?: number;
}

export const formatCurrency = ({
  value,
  currency = "",
  isPrefix = false,
  isWithoutSpace = false,
  format = "floor",
  options,
  decimal = 10,
}: FormatCurrencyParams): string => {
  const displayCurrency = currency || "";
  const space = isWithoutSpace ? "" : " ";
  const displaySpace = currency ? space : "";

  let formattedValue = +value;
  if (format === "floor") {
    formattedValue = getFloorNumber(value, decimal);
  } else if (format === "ceil") {
    formattedValue = getCeilNumber(value, decimal);
  }

  const number = intlNumberFormat(formattedValue, options);

  return isPrefix
    ? displayCurrency + displaySpace + number
    : number + displaySpace + displayCurrency;
};

export function parseFormattedNumber(
  formattedStr: string,
  locale: string = "en-US",
): number {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
  const groupSymbol = parts.find((p) => p.type === "group")?.value || ",";
  const decimalSymbol = parts.find((p) => p.type === "decimal")?.value || ".";

  const normalized = formattedStr
    .replace(new RegExp("\\" + groupSymbol, "g"), "")
    .replace(decimalSymbol, ".");

  return Number(normalized);
}

export function formatEuroIntl(value: number | string): string {
  if (value === null || value === undefined || value === "") return "";

  const num =
    typeof value === "string" ? Number(value.replace(",", ".")) : Number(value);

  if (Number.isNaN(num)) return String(value);

  if (num % 1 === 0) {
    return new Intl.NumberFormat("fr-FR").format(num);
  }

  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export const formatCurrencyInput = (value: string): string => {
  if (!value) return "";

  // Change . to , to let user input 2
  const standardized = value.replace(/\./g, ",");

  // Split integer + decimal parts
  const parts = standardized.split(",");
  const integerPart = parts[0].replace(/\D/g, ""); // only keep integer digits
  const formattedInt = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  if (parts.length > 1) {
    let decimalPart = parts[1].replace(/[^\d]/g, ""); // only keep digits in decimal
    decimalPart = decimalPart.slice(0, 2); // limit to 2 digits
    return `${formattedInt},${decimalPart}`;
  }

  return formattedInt;
};

export const unformatCurrency = (value: string): string => {
  if (!value) return "";
  // Remove spaces and normalize all commas to dots
  const standardized = value.replace(/\s/g, "").replace(/,/g, ".");

  // Keep only digits and dots
  const cleaned = standardized.replace(/[^0-9.]/g, "");

  // Split integer and decimal parts (take only the first dot)
  const [integerPart = "", decimalRest = ""] = cleaned.split(".");
  const intDigits = integerPart.replace(/\D/g, "");
  const decDigits = decimalRest.replace(/\D/g, "").slice(0, 2); // max 2 decimal digits

  if (!intDigits && !decDigits) return "";
  if (!decDigits) return intDigits;

  return `${intDigits}.${decDigits}`;
};
