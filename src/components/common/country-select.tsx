import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { LIST_COUNTRIES } from "@/components/app/popup-subcription/components/list-countries";
import BaseLabel from "@/components/common/base-label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";

interface CountrySelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  label?: string;
  placeholder?: string;
  className?: string;
}

export default function CountrySelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label = "Pays",
  placeholder = "Sélectionnez votre pays",
  className,
}: CountrySelectProps<TFieldValues, TName>) {
  return (
    <div className={cn("mt-3 space-y-1", className)}>
      <BaseLabel title={label} />
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <div className="space-y-1">
            <Select
              value={field.value ?? undefined}
              onValueChange={(value) => field.onChange(value)}
            >
              <SelectTrigger
                className={cn(
                  "input-border input-gradient h-[35px] w-full rounded-xl border text-left focus:border-blueViolet focus:outline-none focus:ring-0",
                  error && "border-crimsonRed focus:border-crimsonRed",
                )}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent className="background-calendar filter-blur card-border-3 max-h-60 rounded-xl">
                {LIST_COUNTRIES.map((country) => (
                  <SelectItem
                    key={country.code}
                    value={country.code}
                    className="hover:!bg-lavenderGray/10"
                  >
                    {country.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && (
              <p className="mt-1 text-sm font-medium text-rose">
                {error.message}
              </p>
            )}
          </div>
        )}
      />
    </div>
  );
}
