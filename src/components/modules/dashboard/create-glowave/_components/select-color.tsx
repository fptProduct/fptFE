import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";

const designSchema = z.object({
  themeColor: z.string().min(1, "Couleur requise"),
  iconColor: z.string().min(1, "Couleur requise"),
});

type DesignFormValues = z.infer<typeof designSchema>;

interface SelectColorProps {
  onThemeColorChange?: (color: string) => void;
  onIconColorChange?: (color: string) => void;
  selectedBgColor: string;
  onBgColorChange: (color: string) => void;
  onWidgetBgColorChange?: (color: string) => void;
  themeColorValue: string;
  iconColorValue: string;
  disabled?: boolean;
}

const SelectColor = ({
  onThemeColorChange,
  onIconColorChange,
  selectedBgColor,
  onBgColorChange,
  onWidgetBgColorChange,
  themeColorValue,
  iconColorValue,
  disabled = false,
}: SelectColorProps) => {
  const [themeColor, setThemeColor] = useState(themeColorValue);
  const [iconColor, setIconColor] = useState(iconColorValue);

  const backgroundColors = ["BLACK", "WHITE"];

  const { control } = useForm<DesignFormValues>({
    resolver: zodResolver(designSchema),
    defaultValues: {
      themeColor: themeColorValue,
      iconColor: iconColorValue,
    },
  });

  // useEffect(() => {
  //   setThemeColor(themeColorValue);
  //   setValue("themeColor", themeColorValue);
  // }, [themeColorValue, setValue]);

  // useEffect(() => {
  //   setIconColor(iconColorValue);
  //   setValue("iconColor", iconColorValue);
  // }, [iconColorValue, setValue]);

  // Function theme color and update manifest
  const setThemeColorAndUpdateManifest = (color: string) => {
    setThemeColor(color);
    onThemeColorChange?.(color);
    // Also update widget background color with the theme color
    onWidgetBgColorChange?.(color);
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:justify-between",
        disabled && "cursor-not-allowed opacity-50",
      )}
    >
      {/* Background */}
      <div className="flex flex-col gap-1">
        <p className="text-base font-medium">Theme Color</p>
        <div className="flex gap-2">
          {backgroundColors.map((color) => (
            <button
              key={color}
              className={cn(
                "mb-2 size-10 rounded-xl border",
                selectedBgColor === color
                  ? "border-blueViolet"
                  : "border-transparent",
                disabled && "cursor-not-allowed opacity-50",
              )}
              style={{ backgroundColor: color }}
              onClick={() => !disabled && onBgColorChange(color)}
              disabled={disabled}
            />
          ))}
        </div>
      </div>

      {/* Thème */}
      <div className="flex flex-col gap-1">
        <p className="text-base font-medium">Thème</p>
        <div className="flex gap-2">
          <div
            className="mb-2 size-10 rounded-xl border"
            style={{ backgroundColor: themeColor }}
          ></div>
          <Controller
            name="themeColor"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                type="text"
                className="h-[38px] w-full min-w-[120px] max-w-[132px] text-center"
                error={error?.message}
                disabled={disabled}
                isShowClear={!disabled}
                onChange={(e) => {
                  field.onChange(e);
                  setThemeColorAndUpdateManifest(e.target.value);
                }}
              />
            )}
          />
        </div>
      </div>

      {/* Pictogrames */}
      <div className="flex flex-col gap-1">
        <p className="text-base font-medium">Pictogrames</p>
        <div className="flex gap-2">
          <div
            className="mb-2 size-10 rounded-xl border"
            style={{ backgroundColor: iconColor }}
          ></div>
          <Controller
            name="iconColor"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                type="text"
                className="h-[38px] w-full min-w-[120px] max-w-[132px] text-center"
                error={error?.message}
                disabled={disabled}
                isShowClear={!disabled}
                onChange={(e) => {
                  field.onChange(e);
                  setIconColor(e.target.value);
                  onIconColorChange?.(e.target.value);
                }}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default SelectColor;
