import { useEffect, useState } from "react";
import { fr } from "date-fns/locale";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import { Calendar } from "@/components/ui/calendar";

interface CalendarProps {
  onClose: () => void;
  onConfirm: (date: Date) => void;
  defaultDate?: Date;
}

const CalendarModal = ({ onClose, onConfirm, defaultDate }: CalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(
    defaultDate || new Date(),
  );
  const [hour, setHour] = useState(selectedDate.getHours());
  const [minute, setMinute] = useState(selectedDate.getMinutes());
  const [hourInput, setHourInput] = useState(hour.toString().padStart(2, "0"));
  const [minuteInput, setMinuteInput] = useState(
    minute.toString().padStart(2, "0"),
  );

  useEffect(() => {
    setHour(selectedDate.getHours());
    setMinute(selectedDate.getMinutes());
    setHourInput(selectedDate.getHours().toString().padStart(2, "0"));
    setMinuteInput(selectedDate.getMinutes().toString().padStart(2, "0"));
  }, [selectedDate]);

  const handleConfirm = () => {
    const date = new Date(selectedDate);
    date.setHours(hour);
    date.setMinutes(minute);
    onConfirm(date);
  };

  return (
    <div className="input-border filter-blur background-calendar mx-auto h-max w-[361px] rounded-xl border p-5">
      <div className="relative flex items-center justify-between">
        <span className="w-full text-center text-base font-medium">
          Programmer l’envoi
        </span>
        <div
          className="absolute right-0 flex size-[18px] cursor-pointer items-center justify-center rounded bg-mistyMauve"
          onClick={onClose}
        >
          <AppIcon src="/assets/close-2.svg" width={14} height={14} />
        </div>
      </div>
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={(date) => date && setSelectedDate(date)}
        locale={fr}
        formatters={{
          formatWeekdayName: (date) => {
            const str = date
              .toLocaleDateString("fr-FR", { weekday: "short" })
              .replace(".", "");
            return str.charAt(0).toUpperCase() + str.slice(1);
          },
          formatMonthCaption: (date) => {
            const month = date.toLocaleDateString("fr-FR", { month: "long" });
            const year = date.getFullYear();
            return month.charAt(0).toUpperCase() + month.slice(1) + " " + year;
          },
        }}
        className="mt-[25px] w-full bg-transparent p-0"
        classNames={{
          root: "text-white text-sm font-medium",
          month_caption:
            "text-sm font-medium text-center text-white w-full mt-1",
          weekday: "text-lavenderGray font-medium w-full text-sm mt-6",
          day: "text-lavenderGray font-medium w-full text-sm",
        }}
      />
      <div className="mt-8 flex items-center justify-center gap-2">
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={2}
          value={hourInput}
          className="input-border input-gradient h-[26px] w-[39px] rounded-[10px] border text-center text-base font-medium focus:outline-none"
          onChange={(e) => {
            let val = e.target.value.replace(/\D/g, "");
            if (val.length > 2) val = val.slice(0, 2);
            setHourInput(val);
          }}
          onBlur={() => {
            const num = Number(hourInput);
            if (!hourInput) {
              setHour(7);
              setHourInput("07");
            } else if (num > 23) {
              setHour(23);
              setHourInput("23");
            } else {
              setHour(num);
              setHourInput(num.toString().padStart(2, "0"));
            }
          }}
        />
        <span className="text-base font-medium">:</span>
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={2}
          className="input-border input-gradient h-[26px] w-[39px] rounded-[10px] border text-center text-base font-medium focus:outline-none"
          value={minuteInput}
          onChange={(e) => {
            let val = e.target.value.replace(/\D/g, "");
            if (val.length > 2) val = val.slice(0, 2);
            setMinuteInput(val);
          }}
          onBlur={() => {
            const num = Number(minuteInput);
            if (!minuteInput) {
              setMinute(0);
              setMinuteInput("00");
            } else if (num > 59) {
              setMinute(59);
              setMinuteInput("59");
            } else {
              setMinute(num);
              setMinuteInput(num.toString().padStart(2, "0"));
            }
          }}
        />
      </div>
      <CommonButton
        variant="primary"
        className="mt-[25px] w-full"
        onClick={handleConfirm}
      >
        <div className="text-white">
          <AppIcon src="/assets/calendar-icon.svg" width={18} height={18} />
        </div>
        <span className="text-base">Programmer</span>
      </CommonButton>
    </div>
  );
};

export default CalendarModal;
