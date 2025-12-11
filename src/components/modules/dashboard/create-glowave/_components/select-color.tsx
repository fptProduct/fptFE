import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";

import ColorPickerPopup from "./icon-color-popup";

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

  const [openThemePicker, setOpenThemePicker] = useState(false);
  const [openIconPicker, setOpenIconPicker] = useState(false);

  const themePickerRef = useRef<HTMLDivElement>(null);
  const iconPickerRef = useRef<HTMLDivElement>(null);

  const backgroundColors = ["BLACK", "WHITE"];

  const { control, setValue } = useForm<DesignFormValues>({
    resolver: zodResolver(designSchema),
    defaultValues: {
      themeColor: themeColorValue,
      iconColor: iconColorValue,
    },
  });

  const setThemeColorAndUpdateManifest = (color: string) => {
    setThemeColor(color);
    onThemeColorChange?.(color);
    onWidgetBgColorChange?.(color);
  };

  const setIconColorAndNotify = (color: string) => {
    setIconColor(color);
    onIconColorChange?.(color);
  };

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (
        themePickerRef.current &&
        !themePickerRef.current.contains(event.target)
      ) {
        setOpenThemePicker(false);
      }
      if (
        iconPickerRef.current &&
        !iconPickerRef.current.contains(event.target)
      ) {
        setOpenIconPicker(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:justify-between",
        disabled && "cursor-not-allowed",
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
      <div className="relative flex flex-col gap-1">
        <p className="text-base font-medium">Thème</p>
        <div className="flex gap-2">
          {/* Color Preview */}
          <div
            className={cn(
              "group relative mb-2 size-10 cursor-pointer rounded-xl border",
              disabled && "cursor-not-allowed opacity-50",
            )}
            style={{ backgroundColor: themeColor }}
            onClick={() => !disabled && setOpenThemePicker(!openThemePicker)}
          >
            <div className="h-full flex-center">
              <AppIcon
                src="/assets/dropper-icon.svg#id"
                width={14}
                height={14}
                className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </div>
          </div>

          {/* Picker Popup */}
          {openThemePicker && (
            <ColorPickerPopup
              ref={themePickerRef}
              color={themeColor}
              onChange={(val) => {
                setThemeColorAndUpdateManifest(val);
                setValue("themeColor", val, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
            />
          )}

          {/* Input */}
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
      <div className="relative flex flex-col gap-1">
        <p className="text-base font-medium">Pictogrames</p>
        <div className="flex gap-2">
          {/* Color Preview */}
          <div
            className={cn(
              "group relative mb-2 size-10 cursor-pointer rounded-xl border",
              disabled && "cursor-not-allowed opacity-50",
            )}
            style={{ backgroundColor: iconColor }}
            onClick={() => !disabled && setOpenIconPicker(!openIconPicker)}
          >
            <div className="h-full flex-center">
              <AppIcon
                src="/assets/dropper-icon.svg#id"
                width={14}
                height={14}
                className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </div>
          </div>

          {/* Picker Popup */}
          {openIconPicker && (
            <ColorPickerPopup
              ref={iconPickerRef}
              color={iconColor}
              onChange={(val) => {
                setIconColorAndNotify(val);
                setValue("iconColor", val, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
            />
          )}

          {/* Input */}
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
