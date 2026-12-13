import React, { useEffect, useId, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import gsap from "gsap";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "pointer-events-none absolute z-50 whitespace-nowrap rounded-md font-medium shadow-lg transition-colors",
  {
    variants: {
      variant: {
        dark: "bg-slate-900 text-white border border-slate-700",
        light: "bg-white text-gray-800 border border-gray-200",
        primary: "bg-indigo-600 text-white border border-indigo-500",
        outline:
          "bg-white/95 text-gray-800 border border-gray-300 backdrop-blur-sm",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        md: "px-3 py-1.5 text-sm",
        lg: "px-4 py-2 text-base",
      },
      position: {
        top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
        left: "right-full top-1/2 -translate-y-1/2 mr-2",
        right: "left-full top-1/2 -translate-y-1/2 ml-2",
      },
    },
    defaultVariants: {
      variant: "dark",
      size: "md",
      position: "top",
    },
  }
);

export interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
  delay?: number;
  disabled?: boolean;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      content,
      children,
      className,
      variant,
      size,
      position = "top",
      delay = 100,
      disabled = false,
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const bubbleRef = useRef<HTMLDivElement | null>(null);
    const tooltipId = useId();

    const showTooltip = () => {
      if (disabled) return;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setVisible(true);
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setVisible(false);
    };

    useEffect(() => {
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }, []);

    useEffect(() => {
      if (!visible || !bubbleRef.current) return;
      const offset =
        position === "top"
          ? { y: 6 }
          : position === "bottom"
          ? { y: -6 }
          : position === "left"
          ? { x: 6 }
          : { x: -6 };

      gsap.fromTo(
        bubbleRef.current,
        { opacity: 0, scale: 0.95, ...offset },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.18,
          ease: "power2.out",
        }
      );
    }, [visible, position]);

    return (
      <div
        ref={ref}
        className="relative inline-flex items-center"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        aria-describedby={visible ? tooltipId : undefined}
        {...props}
      >
        {children}

        {visible && !disabled && (
          <div
            ref={bubbleRef}
            id={tooltipId}
            role="tooltip"
            className={cn(
              tooltipVariants({ variant, size, position }),
              className
            )}
          >
            {content}
          </div>
        )}
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip, tooltipVariants };
