import React, { useState } from "react";
import { cn } from "@/libs/utils";
import { cva } from "class-variance-authority";

const wrapper = cva("relative w-full");
const inputCls = cva(
  "w-full bg-transparent text-gray-900 dark:text-zinc-100 border-b border-gray-500 dark:border-zinc-600 pb-2 pt-6 focus:outline-none transition-all",
  {
    variants: {
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
      },
    },
    defaultVariants: { size: "md" },
  }
);

export interface FloatingLabelProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  size?: "sm" | "md" | "lg";
}

export const FloatingLabelInput = React.forwardRef<
  HTMLInputElement,
  FloatingLabelProps
>(({ label, size = "md", className, onChange, onFocus, onBlur, ...props }, ref) => {
  const [focused, setFocused] = useState(false);
  const [uncontrolledFilled, setUncontrolledFilled] = useState(
    Boolean(props.defaultValue)
  );
  const filled =
    props.value !== undefined ? String(props.value).length > 0 : uncontrolledFilled;
  const shrink = focused || filled;
  return (
    <div className={wrapper()}>
      <input
        ref={ref}
        {...props}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          setUncontrolledFilled(e.target.value.length > 0);
          onBlur?.(e);
        }}
        onChange={(e) => {
          if (props.value === undefined) {
            setUncontrolledFilled(e.target.value.length > 0);
          }
          onChange?.(e);
        }}
        className={cn(inputCls({ size }), className)}
      />
      <label
        className={cn(
          "absolute left-0 top-2 origin-left text-gray-500 dark:text-zinc-400 pointer-events-none transform transition-all",
          shrink ? "-translate-y-4 scale-75" : "translate-y-0 scale-100"
        )}
      >
        {label}
      </label>
    </div>
  );
});
FloatingLabelInput.displayName = "FloatingLabelInput";
