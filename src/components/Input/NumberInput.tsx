import React, { useRef, useState } from "react";
import { Input, type InputProps } from "./Input";

type NumberProps = Omit<InputProps, "type" | "onChange"> & {
  onChange?: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
};

export const NumberInput = React.forwardRef<HTMLInputElement, NumberProps>(
  ({ onChange, step = 1, min, max, value, defaultValue = 0, ...props }, ref) => {
    const innerRef = useRef<HTMLInputElement | null>(null);
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState<number>(
      Number(defaultValue) || 0
    );

    const currentValue = isControlled ? Number(value) || 0 : internalValue;

    const updateValue = (next: number) => {
      if (max !== undefined && next > max) return;
      if (min !== undefined && next < min) return;
      if (!isControlled) {
        setInternalValue(next);
      }
      onChange?.(next);
    };

    const handleInc = () => {
      const domVal = innerRef.current?.value;
      const cur = domVal !== undefined && domVal !== "" ? Number(domVal) : currentValue;
      updateValue(cur + step);
    };

    const handleDec = () => {
      const domVal = innerRef.current?.value;
      const cur = domVal !== undefined && domVal !== "" ? Number(domVal) : currentValue;
      updateValue(cur - step);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const parsed = e.target.value === "" ? 0 : Number(e.target.value);
      if (!Number.isNaN(parsed)) {
        if (!isControlled) setInternalValue(parsed);
        onChange?.(parsed);
      }
    };

    return (
      <div className="flex items-stretch gap-2">
        <div className="flex-1">
          <Input
            {...props}
            ref={(node) => {
              innerRef.current = node;
              if (typeof ref === "function") ref(node);
              else if (ref)
                (ref as React.MutableRefObject<HTMLInputElement | null>).current =
                  node;
            }}
            type="number"
            min={min}
            max={max}
            step={step}
            value={currentValue}
            onChange={handleInputChange}
          />
        </div>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            aria-label="Increment"
            onClick={handleInc}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-100 rounded cursor-pointer transition-colors"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Decrement"
            onClick={handleDec}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-100 rounded cursor-pointer transition-colors"
          >
            −
          </button>
        </div>
      </div>
    );
  }
);
NumberInput.displayName = "NumberInput";
