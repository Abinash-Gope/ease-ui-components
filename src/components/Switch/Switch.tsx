import React, { useId, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";

const switchTrackVariants = cva(
  "relative inline-flex shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "data-[checked=true]:bg-indigo-600",
        success: "data-[checked=true]:bg-emerald-600",
        dark: "data-[checked=true]:bg-slate-900 dark:data-[checked=true]:bg-indigo-500",
      },
      size: {
        sm: "h-5 w-9",
        md: "h-6 w-11",
        lg: "h-7 w-14",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange">,
    VariantProps<typeof switchTrackVariants> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      defaultChecked = false,
      onCheckedChange,
      label,
      description,
      variant,
      size = "md",
      disabled = false,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isOn = isControlled ? checked : internalChecked;
    const autoId = useId();
    const switchId = id ?? autoId;

    const toggle = () => {
      if (disabled) return;
      const next = !isOn;
      if (!isControlled) setInternalChecked(next);
      onCheckedChange?.(next);
    };

    const thumbSize =
      size === "sm"
        ? "h-4 w-4"
        : size === "lg"
        ? "h-6 w-6"
        : "h-5 w-5";

    const thumbShift =
      size === "sm"
        ? "translate-x-4"
        : size === "lg"
        ? "translate-x-7"
        : "translate-x-5";

    return (
      <div
        className={cn(
          "flex w-full gap-3",
          description ? "items-start" : "items-center",
          className
        )}
      >
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isOn}
          data-checked={isOn}
          disabled={disabled}
          onClick={toggle}
          className={cn(
            switchTrackVariants({ variant, size }),
            !isOn && "bg-gray-300 dark:bg-zinc-700"
          )}
          {...props}
        >
          <span
            className={cn(
              "pointer-events-none inline-block rounded-full bg-white shadow-sm transform transition-transform duration-200",
              thumbSize,
              isOn ? thumbShift : "translate-x-0"
            )}
          />
        </button>

        {(label || description) && (
          <div className="space-y-0.5">
            {label && (
              <label
                htmlFor={switchId}
                className="text-sm font-medium text-gray-800 dark:text-zinc-200 cursor-pointer block"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-xs text-gray-500 dark:text-zinc-400">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Switch.displayName = "Switch";

export { Switch, switchTrackVariants };
