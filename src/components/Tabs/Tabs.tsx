import React, { useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import gsap from "gsap";
import { cn } from "@/libs/utils";

const tabListVariants = cva("flex flex-wrap items-center gap-1", {
  variants: {
    variant: {
      underline: "border-b border-gray-200 dark:border-zinc-800 gap-4",
      pill: "p-1 rounded-lg bg-gray-100 dark:bg-zinc-800 w-fit",
      dark: "p-1 rounded-lg bg-slate-900 text-white w-fit",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: {
    variant: "pill",
    size: "md",
  },
});

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof tabListVariants> {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      items,
      value,
      defaultValue,
      onValueChange,
      variant = "pill",
      size = "md",
      className,
      ...props
    },
    ref
  ) => {
    const firstEnabled = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? "";
    const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled);
    const activeId = value !== undefined ? value : internalValue;
    const panelRef = useRef<HTMLDivElement | null>(null);

    const handleSelect = (id: string) => {
      if (value === undefined) setInternalValue(id);
      onValueChange?.(id);
    };

    useEffect(() => {
      if (!panelRef.current) return;
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 4 },
        { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }
      );
    }, [activeId]);

    const activeItem = items.find((item) => item.id === activeId);

    const tabPad =
      size === "sm" ? "px-2.5 py-1" : size === "lg" ? "px-4 py-2" : "px-3 py-1.5";

    return (
      <div ref={ref} className={cn("w-full space-y-4", className)} {...props}>
        <div role="tablist" className={cn(tabListVariants({ variant, size }))}>
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={item.disabled}
                onClick={() => handleSelect(item.id)}
                className={cn(
                  "font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
                  tabPad,
                  variant === "underline"
                    ? cn(
                        "pb-2 border-b-2 -mb-px",
                        isActive
                          ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                          : "border-transparent text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100"
                      )
                    : variant === "dark"
                    ? cn(
                        "rounded-md",
                        isActive
                          ? "bg-indigo-600 text-white"
                          : "text-slate-300 hover:text-white"
                      )
                    : cn(
                        "rounded-md",
                        isActive
                          ? "bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 shadow-sm"
                          : "text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100"
                      )
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {activeItem && (
          <div ref={panelRef} role="tabpanel">
            {activeItem.content}
          </div>
        )}
      </div>
    );
  }
);

Tabs.displayName = "Tabs";

export { Tabs, tabListVariants };
