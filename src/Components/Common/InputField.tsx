import React, { useState } from "react";
import { X } from "lucide-react";

import type {
  FieldError,
  FieldValues,
  Path,
  UseFormRegister
} from "react-hook-form";

interface InputFieldProps<T extends FieldValues> {

  label?: string;

  name: Path<T>;

  type?: string;

  placeholder?: string;

  register: UseFormRegister<T>;

  error?: FieldError;

  required?: boolean;

  leftIcon?: React.ReactNode;

  rightIcon?: React.ReactNode;

  clearable?: boolean;
}

function InputField<T extends FieldValues>({

  label,

  name,

  type = "text",

  placeholder,

  register,

  error,

  required = false,

  leftIcon,

  rightIcon,

  clearable = false

}: InputFieldProps<T>) {

  const [value, setValue] = useState("");

  const clearInput = () => {
    setValue("");
  };

  return (

    <div className="flex flex-col items-start gap-1 mb-4">

      {label && (

        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>

      )}

      <div className="relative w-full">

        {leftIcon && (

          <div className="
          absolute
          left-3
          top-1/2
          -translate-y-1/2
          text-gray-400
          ">

            {leftIcon}

          </div>

        )}

        <input

          type={type}

          placeholder={placeholder}

          value={value}

          {...register(name, {

            required: required
              ? `${label || "This field"} is required`
              : false,

            onChange: (e) => {
              setValue(e.target.value);
            }

          })}

          className={`

          w-full
          px-4
          py-2

          border
          rounded-lg

          outline-none
          transition

          ${leftIcon ? "pl-10" : ""}

          ${rightIcon || clearable ? "pr-10" : ""}

          ${error
            ? "border-red-500 focus:border-red-500"
            : "border-gray-300 focus:border-red-700"
          }

          focus:ring-2

          ${error
            ? "focus:ring-red-200"
            : "focus:ring-red-100"
          }

          `}
        />

        <div className="
        absolute
        right-3
        top-1/2
        -translate-y-1/2
        flex
        items-center
        gap-2
        ">

          {clearable && value && (

            <button

              type="button"

              onClick={clearInput}

              className="text-gray-400 hover:text-gray-600"

            >

              <X size={16} />

            </button>

          )}

          {rightIcon && (

            <div className="text-gray-400">
              {rightIcon}
            </div>

          )}

        </div>

      </div>

      {error && (

        <p className="text-red-500 text-xs">
          {error.message}
        </p>

      )}

    </div>

  );

}

export default InputField;