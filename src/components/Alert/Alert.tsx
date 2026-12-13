import React, { useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";

const alertVariants = cva(
  "w-full rounded-lg border p-4 flex items-start gap-3 transition-colors",
  {
    variants: {
      variant: {
        info: "bg-blue-50 text-blue-900 border-blue-200 dark:bg-blue-950/50 dark:text-blue-100 dark:border-blue-800",
        success:
          "bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-100 dark:border-emerald-800",
        warning:
          "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/50 dark:text-amber-100 dark:border-amber-800",
        error:
          "bg-red-50 text-red-900 border-red-200 dark:bg-red-950/50 dark:text-red-100 dark:border-red-800",
        dark: "bg-slate-900 text-white border-slate-700",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
);

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  animation?: keyof typeof entranceAnimations;
}

const defaultIcons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
  dark: Info,
};

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "info",
      title,
      description,
      icon,
      dismissible = false,
      onDismiss,
      animation = "none",
      children,
      className,
      ...props
    },
    ref
  ) => {
    const [dismissed, setDismissed] = useState(false);
    const alertRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      if (!alertRef.current || animation === "none") return;
      entranceAnimations[animation]?.(alertRef.current);
    }, [animation]);

    if (dismissed) return null;

    const IconComp = defaultIcons[variant ?? "info"];

    const handleDismiss = () => {
      setDismissed(true);
      onDismiss?.();
    };

    return (
      <div
        ref={(node) => {
          alertRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
        }}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        <div className="shrink-0 mt-0.5">
          {icon ?? <IconComp size={18} />}
        </div>
        <div className="flex-1 min-w-0 space-y-1">
          {title && <p className="font-semibold text-sm">{title}</p>}
          {description && (
            <p className="text-sm opacity-90 leading-relaxed">{description}</p>
          )}
          {children}
        </div>
        {dismissible && (
          <button
            type="button"
            aria-label="Dismiss alert"
            onClick={handleDismiss}
            className="shrink-0 p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer transition-colors"
          >
            <X size={15} />
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";

export { Alert, alertVariants };
