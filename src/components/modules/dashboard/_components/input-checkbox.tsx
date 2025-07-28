import { cn } from "@/lib/utils";

interface InputCheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    size?: "sm" | "md";
    className?: string;
}

const InputCheckbox = ({
    checked,
    onChange,
    size = "md",
    className,
}: InputCheckboxProps) => {
    return (
        <label
            className={cn(
                "relative inline-flex cursor-pointer items-center",
                className,
            )}
        >
            <input
                type="checkbox"
                className="peer sr-only"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
            />
            <div
                className={cn(
                    "relative rounded-[4px] border border-lavenderGray bg-transparent transition-all duration-200",
                    "peer-checked:border-none peer-checked:bg-[#7B3FE4]",
                    size === "sm" ? "size-4" : "size-4 md:size-4",
                )}
            >
                {/* checkbox icon */}
                <svg
                    className={cn(
                        "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform text-white transition-opacity duration-200",
                        size === "sm" ? "size-3" : "size-3 md:size-4",
                        checked ? "opacity-100" : "opacity-0",
                    )}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M5 13L9 17L19 7"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        </label>
    );
};

export default InputCheckbox;
