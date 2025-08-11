import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";
import { updateManifestWithIcon } from "@/utils/updateManifest";

const designSchema = z.object({
  themeColor: z.string().min(1, "Couleur requise"),
  iconColor: z.string().min(1, "Couleur requise"),
});

type DesignFormValues = z.infer<typeof designSchema>;

interface SelectColorProps {
  onThemeColorChange?: (color: string) => void;
  onIconColorChange?: (color: string) => void;
  selectedIcon?: string;
  appTitle?: string;
  selectedBgColor: string;
  selectedWidgetBgColor?: string;
  selectedIconColor?: string;
  onBgColorChange: (color: string) => void;
  onWidgetBgColorChange?: (color: string) => void;
}

const SelectColor = ({
  onThemeColorChange,
  onIconColorChange,
  selectedIcon,
  appTitle,
  selectedBgColor,
  onBgColorChange,
  onWidgetBgColorChange,
}: SelectColorProps) => {
  const [themeColor, setThemeColor] = useState("#479d9d");
  const [iconColor, setIconColor] = useState("#ffffff");

  // Remove local selectedBgColor, use prop instead
  // const [selectedBgColor, setSelectedBgColor] = useState<string>("#000000");

  const backgroundColors = ["#0f0915", "#ffffff"];

  const { control } = useForm<DesignFormValues>({
    resolver: zodResolver(designSchema),
    defaultValues: {
      themeColor: "#479d9d",
      iconColor: "#ffffff",
    },
  });

  // Function theme color and update manifest
  const setThemeColorAndUpdateManifest = (color: string) => {
    setThemeColor(color);
    onThemeColorChange?.(color);
    // Also update widget background color with the theme color
    onWidgetBgColorChange?.(color);
    if (selectedIcon && appTitle && color) {
      updateManifestWithIcon(selectedIcon, appTitle);
    }
  };

  return (
    <div className="flex flex-col gap-6 md:flex-row md:justify-between">
      {/* Background */}
      <div className="flex flex-col gap-1">
        <p className="text-base font-medium">Background</p>
        <div className="flex gap-2">
          {backgroundColors.map((color) => (
            <button
              key={color}
              className={cn(
                "mb-2 size-10 rounded-xl border",
                selectedBgColor === color
                  ? "border-blueViolet"
                  : "border-transparent",
              )}
              style={{ backgroundColor: color }}
              onClick={() => onBgColorChange(color)}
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
