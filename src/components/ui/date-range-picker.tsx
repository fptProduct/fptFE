import * as React from "react";
import {
  addMonths,
  endOfDay,
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  isEqual,
  isValid,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subDays,
  subMonths,
  subYears,
} from "date-fns";
import { fr, type Locale } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";

import AppIcon from "../app/app-icon";
import CommonButton from "../common/button";
import ButtonAction from "../modules/dashboard/_components/button-action";

import { DateInput } from "./date-input";

export interface DateTimeRange {
  from: Date | undefined;
  to: Date | undefined;
}

export type PresetName =
  | "all"
  | "today"
  | "yesterday"
  | "last7"
  | "last14"
  | "last30"
  | "thisWeek"
  | "lastWeek"
  | "thisMonth"
  | "lastMonth"
  | "last6Months"
  | "lastYear";

export const getPresetDateRange = (presetName: PresetName): DateTimeRange => {
  const now = new Date();
  const today = startOfDay(now);
  const endToday = endOfDay(now);

  switch (presetName) {
    case "all":
      return { from: undefined, to: undefined };
    case "today":
      return { from: today, to: endToday };
    case "yesterday": {
      const yesterday = subDays(today, 1);
      return { from: yesterday, to: endOfDay(yesterday) };
    }
    case "last7":
      return { from: subDays(today, 6), to: endToday };
    case "last14":
      return { from: subDays(today, 13), to: endToday };
    case "last30":
      return { from: subDays(today, 29), to: endToday };
    case "thisWeek":
      return {
        from: startOfWeek(today, { weekStartsOn: 0 }),
        to: endToday,
      };
    case "lastWeek": {
      const lastWeekStart = startOfWeek(subDays(today, 7), {
        weekStartsOn: 1,
      });
      const lastWeekEnd = endOfWeek(lastWeekStart, { weekStartsOn: 1 });
      return {
        from: lastWeekStart,
        to: lastWeekEnd,
      };
    }
    case "thisMonth":
      return {
        from: startOfMonth(today),
        to: endToday,
      };
    case "lastMonth": {
      const lastMonth = subMonths(today, 1);
      return {
        from: startOfMonth(lastMonth),
        to: endOfMonth(lastMonth),
      };
    }
    case "last6Months": {
      const sixMonthsAgo = subMonths(today, 5);
      return {
        from: startOfMonth(sixMonthsAgo),
        to: endToday,
      };
    }
    case "lastYear": {
      const lastYear = subYears(today, 1);
      return {
        from: startOfYear(lastYear),
        to: endOfYear(lastYear),
      };
    }
    default:
      throw new Error(`Unknown date range preset: ${presetName}`);
  }
};

interface Preset {
  name: string;
  label: string;
}

const PRESETS: Preset[] = [
  { name: "today", label: "Aujourd’hui" },
  { name: "yesterday", label: "Hier" },
  { name: "lastWeek", label: "La semaine dernière" },
  { name: "lastMonth", label: "Le mois dernier" },
  { name: "last6Months", label: "Les 6 derniers mois" },
  { name: "lastYear", label: "L’année dernière" },
  { name: "all", label: "Depuis toujours" },

  // { name: "last7", label: "Les 7 derniers jours" },
  // { name: "last14", label: "Les 14 derniers jours" },
  // { name: "last30", label: "Les 30 derniers jour" },
  // { name: "thisWeek", label: "Cette semaine" },
  // { name: "thisMonth", label: "Ce mois-ci" },
  // { name: "lastMonth", label: "Mois dernier" },
];

export interface DateTimeRangePickerProps {
  onUpdate?: (values: { range: DateTimeRange }) => void;
  initialDateFrom?: Date | string;
  initialDateTo?: Date | string;
  align?: "start" | "center" | "end";
  locale?: Locale;
  isDisplayDatePicker?: boolean;
  className?: string;
}

const formatDateTime = (date: Date | undefined, locale: Locale): string => {
  if (!date || !isValid(date)) return "Toutes les dates";
  const formatted = format(date, "dd MMMM yyyy", { locale });
  const [day, month, year] = formatted.split(" ");
  return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`;
};

const getDateAdjustedForTimezone = (
  dateInput: Date | string | undefined,
): Date | undefined => {
  if (!dateInput) return undefined;
  if (typeof dateInput === "string") {
    const parts = dateInput.split("-").map((part) => Number.parseInt(part, 10));
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date(dateInput);
};

export const DateRangePicker: React.FC<DateTimeRangePickerProps> = ({
  initialDateFrom,
  initialDateTo,
  onUpdate,
  align = "center",
  locale = fr,
  isDisplayDatePicker = false,
  className,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [committedRange, setCommittedRange] = React.useState<DateTimeRange>({
    from: getDateAdjustedForTimezone(initialDateFrom),
    to: getDateAdjustedForTimezone(initialDateTo),
  });
  const [range, setRange] = React.useState<DateTimeRange>({
    from: getDateAdjustedForTimezone(initialDateFrom),
    to: getDateAdjustedForTimezone(initialDateTo),
  });

  const openedRangeRef = React.useRef<DateTimeRange>(committedRange);
  const [selectedPreset, setSelectedPreset] = React.useState<
    string | undefined
  >(undefined);
  const [calendarMonths, setCalendarMonths] = React.useState<[Date, Date]>([
    new Date(),
    addMonths(new Date(), 1),
  ]);

  const setPreset = (preset: string): void => {
    const newRange = getPresetDateRange(preset as PresetName);
    setRange(newRange);
    setSelectedPreset(preset);
    if (newRange.from) {
      setCalendarMonths([newRange.from, addMonths(newRange.from, 1)]);
    } else {
      // For "all" preset, keep current calendar months or reset to current date
      setCalendarMonths([new Date(), addMonths(new Date(), 1)]);
    }
  };

  const checkPreset = React.useCallback(() => {
    // If both dates are undefined, it's "all" preset
    if (!range.from && !range.to) {
      setSelectedPreset("all");
      return;
    }

    // If only one date is set, don't match any preset
    if (!range.from || !range.to) {
      setSelectedPreset(undefined);
      return;
    }

    // Check if current range matches any preset
    for (const preset of PRESETS) {
      const presetRange = getPresetDateRange(preset.name as PresetName);
      if (
        isEqual(startOfDay(range.from), startOfDay(presetRange.from!)) &&
        isEqual(endOfDay(range.to), endOfDay(presetRange.to!))
      ) {
        setSelectedPreset(preset.name);
        return;
      }
    }
    setSelectedPreset(undefined);
  }, [range]);

  const getMatchingPresetName = React.useCallback(
    (r: DateTimeRange): string | undefined => {
      if (!r.from && !r.to) return "all";
      if (!r.from || !r.to) return undefined;
      for (const preset of PRESETS) {
        const presetRange = getPresetDateRange(preset.name as PresetName);
        if (
          isEqual(startOfDay(r.from), startOfDay(presetRange.from!)) &&
          isEqual(endOfDay(r.to), endOfDay(presetRange.to!))
        ) {
          return preset.name;
        }
      }
      return undefined;
    },
    [],
  );

  React.useEffect(() => {
    checkPreset();
  }, [checkPreset]);

  React.useEffect(() => {
    if (isOpen) {
      // When opening, start editing from the committed value
      setRange(committedRange);
      openedRangeRef.current = committedRange;
      if (committedRange.from) {
        setCalendarMonths([
          committedRange.from,
          addMonths(committedRange.from, 1),
        ]);
      }
    }
  }, [isOpen, committedRange]);

  const PresetButton = ({
    preset,
    label,
    isSelected,
  }: {
    preset: string;
    label: string;
    isSelected: boolean;
  }) => (
    <Button
      className={cn(
        "h-[27px] justify-start rounded-[8px] py-1 pl-2 text-sm hover:bg-lavenderGray/20",
        isSelected && "bg-lavenderGray/20",
      )}
      variant="ghost"
      onClick={() => setPreset(preset)}
    >
      {label}
    </Button>
  );

  const areRangesEqual = (a?: DateTimeRange, b?: DateTimeRange): boolean => {
    if (!a || !b) return a === b;
    return (
      isEqual(a.from || new Date(), b.from || new Date()) &&
      isEqual(a.to || new Date(), b.to || new Date())
    );
  };

  React.useEffect(() => {
    if (isOpen) {
      openedRangeRef.current = range;
    }
  }, [isOpen]);

  const handleFromDateTimeChange = (date: Date) => {
    setRange((prev) => ({ ...prev, from: date }));
    // When manually entering dates, clear preset selection
    setSelectedPreset(undefined);
  };

  const handleToDateTimeChange = (date: Date) => {
    setRange((prev) => ({ ...prev, to: date }));
    // When manually entering dates, clear preset selection
    setSelectedPreset(undefined);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div>
          <div className="hidden lg:flex">
            <Button
              variant="outline"
              className={cn(
                "input-border input-gradient flex h-[33px] items-center gap-[6px] rounded-l-xl rounded-r-none px-3 py-[7px]",
                className,
              )}
            >
              <span className="text-sm font-medium text-lavenderGray">
                {(() => {
                  const name = getMatchingPresetName(committedRange);
                  return name
                    ? PRESETS.find((p) => p.name === name)?.label || name
                    : "Date sélectionnée";
                })()}
              </span>
              <img
                src="/assets/chevron-down-icon.svg#id"
                width={10}
                height={10}
              />
            </Button>
            <Button
              variant="outline"
              className={cn(
                "input-border input-gradient flex h-[33px] items-center gap-[6px] rounded-l-none rounded-r-xl border-l-0 px-3 py-[7px]",
                className,
              )}
            >
              <div className="text-lavenderGray">
                <AppIcon
                  src="/assets/calendar-icon.svg#id"
                  width={14}
                  height={14}
                />
              </div>
              <div className="flex items-center text-lavenderGray">
                {committedRange.from && committedRange.to ? (
                  <>
                    <span> {formatDateTime(committedRange.from, locale)}</span>
                    <span className="mx-2">-</span>
                    {committedRange.to && (
                      <span>{formatDateTime(committedRange.to, locale)}</span>
                    )}
                  </>
                ) : (
                  <span>Toutes les dates</span>
                )}
              </div>
            </Button>
          </div>
          {isDisplayDatePicker ? (
            <Button
              variant="outline"
              className={cn(
                "input-border input-gradient flex h-[33px] items-center gap-[6px] rounded-xl px-3 py-[7px] lg:hidden",
                className,
              )}
            >
              <div className="text-lavenderGray">
                <AppIcon
                  src="/assets/calendar-icon.svg#id"
                  width={14}
                  height={14}
                />
              </div>
              <div className="flex items-center text-lavenderGray">
                {committedRange.from && committedRange.to ? (
                  <>
                    <span> {formatDateTime(committedRange.from, locale)}</span>
                    <span className="mx-2">-</span>
                    {committedRange.to && (
                      <span>{formatDateTime(committedRange.to, locale)}</span>
                    )}
                  </>
                ) : (
                  <span>Toutes les dates</span>
                )}
              </div>
            </Button>
          ) : (
            <ButtonAction
              icon={
                <div className="text-lavenderGray">
                  <AppIcon
                    src="/assets/calendar-icon.svg#id"
                    width={14}
                    height={14}
                  />
                </div>
              }
              onClick={() => setIsOpen(true)}
              className="flex size-[33px] lg:hidden"
            />
          )}
        </div>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto rounded-[18px] p-0"
        align={align}
        sideOffset={4}
      >
        <div className="background-calendar flex max-h-[550px] flex-col overflow-y-auto rounded-[18px] pb-1 scrollbar-hide sm:max-h-[700px] md:flex-row md:overflow-hidden md:pb-0">
          <div className="flex flex-col gap-3 border-b border-r px-4 pb-5 pt-4 md:border-b-0">
            {PRESETS.map((preset) => (
              <PresetButton
                key={preset.name}
                preset={preset.name}
                label={preset.label}
                isSelected={selectedPreset === preset.name}
              />
            ))}
          </div>
          <div className="flex flex-col">
            <div className="flex flex-col gap-4 lg:flex-row">
              {/* Calendar Section */}
              <div>
                <div className="hidden border-b md:flex">
                  {/* Two calendars side by side for desktop */}
                  <div className="w-[280px] border-x p-4">
                    <Calendar
                      mode="range"
                      selected={range}
                      onSelect={(newRange) =>
                        newRange && setRange(newRange as DateTimeRange)
                      }
                      month={calendarMonths[0]}
                      onMonthChange={(month) =>
                        setCalendarMonths([month, addMonths(month, 1)])
                      }
                      locale={fr}
                      formatters={{
                        formatWeekdayName: (date) => {
                          const str = date
                            .toLocaleDateString("fr-FR", { weekday: "short" })
                            .replace(".", "");
                          return str.charAt(0).toUpperCase() + str.slice(1);
                        },
                        formatMonthCaption: (date) => {
                          const month = date.toLocaleDateString("fr-FR", {
                            month: "long",
                          });
                          const year = date.getFullYear();
                          return (
                            month.charAt(0).toUpperCase() +
                            month.slice(1) +
                            " " +
                            year
                          );
                        },
                      }}
                      className="border-none bg-transparent p-0"
                      classNames={{
                        root: "text-white text-sm font-medium",
                        month_caption:
                          "text-sm font-medium text-center text-white w-full mt-1",
                        weekday:
                          "text-lavenderGray font-medium w-full text-sm mt-6",
                        day: "text-lavenderGray font-medium w-full text-sm [&>button]:!w-[25px] [&>button]:!h-[22px] [&>button]:min-w-[25px]",
                        week: "mt-3 flex w-full rounded-md overflow-hidden",
                        caption_label: "!text-base",
                      }}
                    />
                  </div>
                  <div className="w-[280px] p-4">
                    <Calendar
                      mode="range"
                      selected={range}
                      onSelect={(newRange) =>
                        newRange && setRange(newRange as DateTimeRange)
                      }
                      month={calendarMonths[1]}
                      onMonthChange={(month) =>
                        setCalendarMonths([subMonths(month, 1), month])
                      }
                      locale={fr}
                      formatters={{
                        formatWeekdayName: (date) => {
                          const str = date
                            .toLocaleDateString("fr-FR", { weekday: "short" })
                            .replace(".", "");
                          return str.charAt(0).toUpperCase() + str.slice(1);
                        },
                        formatMonthCaption: (date) => {
                          const month = date.toLocaleDateString("fr-FR", {
                            month: "long",
                          });
                          const year = date.getFullYear();
                          return (
                            month.charAt(0).toUpperCase() +
                            month.slice(1) +
                            " " +
                            year
                          );
                        },
                      }}
                      className="border-none bg-transparent p-0"
                      classNames={{
                        root: "text-white text-sm font-medium",
                        month_caption:
                          "text-sm font-medium text-center text-white w-full mt-1",
                        weekday:
                          "text-lavenderGray font-medium w-full text-sm mt-6",
                        day: "text-lavenderGray font-medium w-full text-sm [&>button]:!w-[25px] [&>button]:!h-[22px] [&>button]:min-w-[25px]",
                        week: "mt-3 flex w-full rounded-md overflow-hidden",
                        caption_label: "!text-base",
                      }}
                    />
                  </div>
                </div>

                {/* Single calendar for mobile */}
                <div className="w-[361px] border-b p-3 md:hidden">
                  <Calendar
                    mode="range"
                    selected={range}
                    onSelect={(newRange) =>
                      newRange && setRange(newRange as DateTimeRange)
                    }
                    locale={fr}
                    formatters={{
                      formatWeekdayName: (date) => {
                        const str = date
                          .toLocaleDateString("fr-FR", { weekday: "short" })
                          .replace(".", "");
                        return str.charAt(0).toUpperCase() + str.slice(1);
                      },
                      formatMonthCaption: (date) => {
                        const month = date.toLocaleDateString("fr-FR", {
                          month: "long",
                        });
                        const year = date.getFullYear();
                        return (
                          month.charAt(0).toUpperCase() +
                          month.slice(1) +
                          " " +
                          year
                        );
                      },
                    }}
                    className="border-none bg-transparent p-0"
                    classNames={{
                      root: "text-white text-sm font-medium",
                      month_caption:
                        "text-sm font-medium text-center text-white w-full mt-1",
                      weekday:
                        "text-lavenderGray font-medium w-full text-sm mt-6",
                      day: "text-lavenderGray font-medium w-full text-sm [&>button]:!w-[25px] [&>button]:!h-[22px] [&>button]:min-w-[25px]",
                      week: "mt-3 flex w-full rounded-md overflow-hidden",
                      caption_label: "!text-base",
                    }}
                  />
                </div>
              </div>
            </div>
            {/* Footer Actions */}
            <div className="flex flex-col p-4 md:flex-row">
              <div className="flex flex-1 flex-col items-start justify-between gap-2 md:flex-row md:items-center">
                {selectedPreset !== "all" && (
                  <>
                    <div className="flex w-full items-center justify-between md:w-max">
                      <p className="block text-sm font-medium text-lavenderGray md:hidden">
                        Date de début
                      </p>
                      <DateInput
                        value={range.from}
                        onChange={handleFromDateTimeChange}
                      />
                    </div>
                    <div className="hidden h-[1px] w-[12px] bg-lavenderGray md:block"></div>
                    <div className="flex w-full justify-between">
                      <p className="block text-sm font-medium text-lavenderGray md:hidden">
                        Date de fin
                      </p>
                      <DateInput
                        value={range.to}
                        onChange={handleToDateTimeChange}
                      />
                    </div>
                  </>
                )}
                {selectedPreset === "all" && (
                  <div className="flex w-full items-center justify-center">
                    <p className="text-sm font-medium text-lavenderGray">
                      Toutes les dates sélectionnées
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-8 flex flex-1 items-center justify-end gap-2 md:mt-0">
                <CommonButton
                  variant="quaternary"
                  onClick={() => {
                    setIsOpen(false);
                    // Revert working selection to last committed values
                    setRange(committedRange);
                    setSelectedPreset(getMatchingPresetName(committedRange));
                  }}
                  className="h-[31px] flex-1 md:w-[92px] md:flex-none"
                  classNameContent="text-sm font-medium text-quaternary"
                >
                  Annuler
                </CommonButton>
                <CommonButton
                  variant="primary"
                  onClick={() => {
                    setIsOpen(false);
                    if (!areRangesEqual(range, committedRange)) {
                      setCommittedRange(range);
                      onUpdate?.({ range });
                    }
                  }}
                  className="h-[31px] flex-1 md:w-[104px] md:flex-none"
                  classNameContent="text-sm font-medium h-[26px]"
                >
                  Appliquer
                </CommonButton>
              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

DateRangePicker.displayName = "DateRangePicker";
