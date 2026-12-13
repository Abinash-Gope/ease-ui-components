import React, { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { cn } from "@/libs/utils";

const accordionVariants = cva("w-full rounded-lg border divide-y transition-colors", {
  variants: {
    variant: {
      light:
        "bg-white text-gray-900 border-gray-200 divide-gray-200 shadow-sm",
      dark: "bg-slate-900 text-white border-slate-700 divide-slate-700 shadow-md",
      outline:
        "bg-transparent text-gray-800 border-gray-300 divide-gray-300 dark:text-zinc-100 dark:border-zinc-700 dark:divide-zinc-700",
    },
    size: {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    },
  },
  defaultVariants: {
    variant: "light",
    size: "md",
  },
});

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export interface AccordionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof accordionVariants> {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  onChange?: (openIds: string[]) => void;
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      items,
      allowMultiple = false,
      defaultOpenIds = [],
      onChange,
      variant,
      size,
      className,
      ...props
    },
    ref
  ) => {
    const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

    const toggleItem = (id: string) => {
      const isOpen = openIds.includes(id);
      let next: string[];
      if (allowMultiple) {
        next = isOpen ? openIds.filter((x) => x !== id) : [...openIds, id];
      } else {
        next = isOpen ? [] : [id];
      }
      setOpenIds(next);
      onChange?.(next);
    };

    const paddingCls =
      size === "sm" ? "px-3.5 py-2.5" : size === "lg" ? "px-5 py-4" : "px-4 py-3";

    return (
      <div
        ref={ref}
        className={cn(accordionVariants({ variant, size }), className)}
        {...props}
      >
        {items.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className={cn(
                  "w-full flex items-center justify-between gap-3 text-left font-medium cursor-pointer transition-colors hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
                  paddingCls
                )}
              >
                <span>{item.title}</span>
                <ChevronDown
                  size={16}
                  className={cn(
                    "shrink-0 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              {isOpen && (
                <div
                  className={cn(
                    "pt-0 text-sm opacity-80 leading-relaxed",
                    paddingCls
                  )}
                >
                  {item.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }
);

Accordion.displayName = "Accordion";

export { Accordion, accordionVariants };
