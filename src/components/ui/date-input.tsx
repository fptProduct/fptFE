import * as React from "react";

import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";

interface DateInputProps {
  value?: Date;
  onChange: (date: Date) => void;
  disabled?: boolean;
  className?: string;
}

interface DateParts {
  day: number | "";
  month: number | "";
  year: number | "";
}

const DateInput: React.FC<DateInputProps> = ({
  value,
  onChange,
  disabled = false,
  className,
}) => {
  const [date, setDate] = React.useState<DateParts>(() => {
    if (!value) {
      return { day: "", month: "", year: "" };
    }
    const d = new Date(value);
    return {
      day: d.getDate(),
      month: d.getMonth() + 1,
      year: d.getFullYear(),
    };
  });

  const monthRef = React.useRef<HTMLInputElement | null>(null);
  const dayRef = React.useRef<HTMLInputElement | null>(null);
  const yearRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!value) {
      const emptyDate: DateParts = { day: "", month: "", year: "" };
      setDate(emptyDate);
      initialDate.current = emptyDate;
      return;
    }
    const d = new Date(value);
    const newDate: DateParts = {
      day: d.getDate(),
      month: d.getMonth() + 1,
      year: d.getFullYear(),
    };
    setDate(newDate);
    initialDate.current = newDate;
  }, [value]);

  const validateDate = (field: keyof DateParts, value: number): boolean => {
    if (
      (field === "day" && (value < 1 || value > 31)) ||
      (field === "month" && (value < 1 || value > 12)) ||
      (field === "year" && (value < 1000 || value > 9999))
    ) {
      return false;
    }

    const newDate = { ...date, [field]: value };
    if (newDate.day === "" || newDate.month === "" || newDate.year === "") {
      return false;
    }
    const d = new Date(
      newDate.year as number,
      (newDate.month as number) - 1,
      newDate.day as number,
    );
    return (
      d.getFullYear() === newDate.year &&
      d.getMonth() + 1 === (newDate.month as number) &&
      d.getDate() === (newDate.day as number)
    );
  };

  const handleInputChange =
    (field: keyof DateParts) => (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;

      const newValue = e.target.value ? Number(e.target.value) : "";
      const isValid =
        typeof newValue === "number" && validateDate(field, newValue);

      const newDate = { ...date, [field]: newValue };
      setDate(newDate);

      if (isValid) {
        // Update initialDate.current when it has a valid value
        initialDate.current = newDate;
        onChange(
          new Date(
            newDate.year as number,
            (newDate.month as number) - 1,
            newDate.day as number,
          ),
        );
      }
    };

  const initialDate = React.useRef<DateParts>(
    (() => {
      if (!value) {
        return { day: "", month: "", year: "" };
      }
      const d = new Date(value);
      return {
        day: d.getDate(),
        month: d.getMonth() + 1,
        year: d.getFullYear(),
      };
    })(),
  );

  const handleBlur =
    (field: keyof DateParts) =>
    (e: React.FocusEvent<HTMLInputElement>): void => {
      if (disabled) return;

      if (!e.target.value) {
        // If user deletes value, restore to original value of that field
        const restoredDate = { ...date, [field]: initialDate.current[field] };
        setDate(restoredDate);
        return;
      }

      const newValue = Number(e.target.value);
      const isValid = validateDate(field, newValue);

      if (!isValid) {
        // If the value is invalid, restore the field to its original value
        const restoredDate = { ...date, [field]: initialDate.current[field] };
        setDate(restoredDate);
      } else {
        // If the value is valid, update initialDate.current
        initialDate.current = { ...date, [field]: newValue };
      }
    };

  const handleKeyDown =
    (field: keyof DateParts) => (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (disabled) return;

      if (e.metaKey || e.ctrlKey) {
        return;
      }

      if (
        !/^[0-9]$/.test(e.key) &&
        ![
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Delete",
          "Tab",
          "Backspace",
          "Enter",
        ].includes(e.key)
      ) {
        e.preventDefault();
        return;
      }

      if (e.key === "ArrowUp") {
        if (date.day === "" || date.month === "" || date.year === "") return;
        e.preventDefault();
        let newDate = { ...date };

        if (field === "day") {
          const currentDay = date.day as number;
          const currentMonth = date.month as number;
          const currentYear = date.year as number;
          if (currentDay === new Date(currentYear, currentMonth, 0).getDate()) {
            newDate = {
              ...newDate,
              day: 1,
              month: ((currentMonth % 12) + 1) as number,
            };
            if (newDate.month === 1) newDate.year = (currentYear + 1) as number;
          } else {
            newDate.day = (currentDay + 1) as number;
          }
        }

        if (field === "month") {
          const currentMonth = date.month as number;
          const currentYear = date.year as number;
          if (currentMonth === 12) {
            newDate = {
              ...newDate,
              month: 1,
              year: (currentYear + 1) as number,
            };
          } else {
            newDate.month = (currentMonth + 1) as number;
          }
        }

        if (field === "year") {
          const currentYear = date.year as number;
          newDate.year = (currentYear + 1) as number;
        }

        setDate(newDate);
        onChange(
          new Date(
            newDate.year as number,
            (newDate.month as number) - 1,
            newDate.day as number,
          ),
        );
      } else if (e.key === "ArrowDown") {
        if (date.day === "" || date.month === "" || date.year === "") return;
        e.preventDefault();
        let newDate = { ...date };

        if (field === "day") {
          const currentDay = date.day as number;
          let currentMonth = date.month as number;
          let currentYear = date.year as number;
          if (currentDay === 1) {
            currentMonth -= 1;
            if (currentMonth === 0) {
              currentMonth = 12;
              currentYear -= 1;
            }
            newDate = {
              ...newDate,
              month: currentMonth as number,
              year: currentYear as number,
              day: new Date(currentYear, currentMonth, 0).getDate(),
            };
          } else {
            newDate.day = (currentDay - 1) as number;
          }
        }

        if (field === "month") {
          const currentMonth = date.month as number;
          const currentYear = date.year as number;
          if (currentMonth === 1) {
            newDate = {
              ...newDate,
              month: 12,
              year: (currentYear - 1) as number,
            };
          } else {
            newDate.month = (currentMonth - 1) as number;
          }
        }

        if (field === "year") {
          const currentYear = date.year as number;
          newDate.year = (currentYear - 1) as number;
        }

        setDate(newDate);
        onChange(
          new Date(
            newDate.year as number,
            (newDate.month as number) - 1,
            newDate.day as number,
          ),
        );
      }

      if (e.key === "ArrowRight") {
        if (
          e.currentTarget.selectionStart === e.currentTarget.value.length ||
          (e.currentTarget.selectionStart === 0 &&
            e.currentTarget.selectionEnd === e.currentTarget.value.length)
        ) {
          e.preventDefault();
          if (field === "day") monthRef.current?.focus();
          if (field === "month") yearRef.current?.focus();
        }
      } else if (e.key === "ArrowLeft") {
        if (
          e.currentTarget.selectionStart === 0 ||
          (e.currentTarget.selectionStart === 0 &&
            e.currentTarget.selectionEnd === e.currentTarget.value.length)
        ) {
          e.preventDefault();
          if (field === "month") dayRef.current?.focus();
          if (field === "year") monthRef.current?.focus();
        }
      }
    };

  return (
    <div
      className={cn(
        "input-gradient input-border flex items-center rounded-xl border px-1 text-sm",
        className,
      )}
    >
      <Input
        type="text"
        ref={dayRef}
        max={31}
        maxLength={2}
        value={date.day === "" ? "" : String(date.day)}
        onChange={handleInputChange("day")}
        onKeyDown={handleKeyDown("day")}
        onFocus={(e) => {
          if (window.innerWidth > 1024) {
            e.target.select();
          }
        }}
        onBlur={handleBlur("day")}
        className="h-[31px] w-7 border-none p-0 text-center text-sm font-medium outline-none"
        placeholder="JJ"
        disabled={disabled}
      />
      <span className="-mx-px text-sm font-medium opacity-50">/</span>
      <Input
        type="text"
        ref={monthRef}
        max={12}
        maxLength={2}
        value={date.month === "" ? "" : String(date.month)}
        onChange={handleInputChange("month")}
        onKeyDown={handleKeyDown("month")}
        onFocus={(e) => {
          if (window.innerWidth > 1024) {
            e.target.select();
          }
        }}
        onBlur={handleBlur("month")}
        className="h-[31px] w-6 border-none p-0 text-center text-sm font-medium outline-none"
        placeholder="MM"
        disabled={disabled}
      />
      <span className="-mx-px text-sm font-medium opacity-50">/</span>
      <Input
        type="text"
        ref={yearRef}
        max={9999}
        maxLength={4}
        value={date.year === "" ? "" : String(date.year)}
        onChange={handleInputChange("year")}
        onKeyDown={handleKeyDown("year")}
        onFocus={(e) => {
          if (window.innerWidth > 1024) {
            e.target.select();
          }
        }}
        onBlur={handleBlur("year")}
        className="h-[31px] w-12 border-none p-0 text-center text-sm font-medium outline-none"
        placeholder="AAAA"
        disabled={disabled}
      />
    </div>
  );
};

DateInput.displayName = "DateInput";

export { DateInput };
