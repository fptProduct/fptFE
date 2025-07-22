import React from "react";
import { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

import { Spinner } from "./loading";

interface ButtonPrimaryProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
    isLoading?: boolean;
    className?: string;
}

const ButtonPrimary = ({
    title,
    isLoading = false,
    className,
    disabled,
    ...props
}: ButtonPrimaryProps) => {
    return (
        <button
            className={cn(
                "relative rounded-[10px] text-base font-normal text-white transition-all duration-300",
                "hover:bg-[var(--button-primary-hover)]",
                "disabled:cursor-not-allowed disabled:opacity-50",
                className,
            )}
            style={{
                background: "var(--gradient-primary)",
            }}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? (
                <div className="absolute inset-0 flex-center">
                    <Spinner size={20} className="text-white" />
                </div>
            ) : null}
            <span className={cn(isLoading && "invisible")}>{title}</span>
        </button>
    );
};

export default ButtonPrimary;
