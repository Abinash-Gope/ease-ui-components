import React, { useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import gsap from "gsap";
import { cn } from "@/libs/utils";

const progressTrackVariants = cva(
  "w-full overflow-hidden rounded-full bg-gray-200 dark:bg-zinc-800",
  {
    variants: {
      size: {
        sm: "h-1.5",
        md: "h-2.5",
        lg: "h-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

const progressBarVariants = cva("h-full rounded-full transition-colors", {
  variants: {
    variant: {
      primary: "bg-indigo-600",
      success: "bg-emerald-600",
      warning: "bg-amber-500",
      destructive: "bg-red-600",
      dark: "bg-slate-900 dark:bg-zinc-200",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export interface ProgressProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressTrackVariants>,
    VariantProps<typeof progressBarVariants> {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  animated?: boolean;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value = 0,
      max = 100,
      label,
      showValue = false,
      animated = true,
      variant,
      size,
      className,
      ...props
    },
    ref
  ) => {
    const safeMax = max > 0 ? max : 100;
    const clamped = Math.max(0, Math.min(safeMax, value));
    const percent = Math.round((clamped / safeMax) * 100);
    const barRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      if (!barRef.current) return;
      if (animated) {
        gsap.to(barRef.current, {
          width: `${percent}%`,
          duration: 0.45,
          ease: "power2.out",
        });
      } else {
        barRef.current.style.width = `${percent}%`;
      }
    }, [percent, animated]);

    return (
      <div ref={ref} className={cn("w-full space-y-1.5", className)} {...props}>
        {(label || showValue) && (
          <div className="flex items-center justify-between text-xs font-medium text-gray-700 dark:text-zinc-300">
            <span>{label}</span>
            {showValue && <span>{percent}%</span>}
          </div>
        )}
        <div
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={safeMax}
          className={cn(progressTrackVariants({ size }))}
        >
          <div
            ref={barRef}
            style={{ width: animated ? undefined : `${percent}%` }}
            className={cn(progressBarVariants({ variant }))}
          />
        </div>
      </div>
    );
  }
);

Progress.displayName = "Progress";

export { Progress, progressTrackVariants, progressBarVariants };
