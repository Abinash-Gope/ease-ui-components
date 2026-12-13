import { Slot } from "@radix-ui/react-slot";
import React, { useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";

const layoutVariants = cva("w-full transition-all", {
  variants: {
    variant: {
      transparent: "bg-transparent",
      light: "bg-white text-gray-800 border border-gray-200 rounded-lg shadow-sm",
      dark: "bg-slate-900 text-white border border-slate-700 rounded-lg shadow-md",
      outline:
        "bg-transparent text-gray-800 border border-gray-300 dark:text-zinc-100 dark:border-zinc-700 rounded-lg",
    },
    display: {
      flex: "flex",
      grid: "grid",
      block: "block",
    },
    direction: {
      row: "flex-row",
      col: "flex-col",
      rowReverse: "flex-row-reverse",
      colReverse: "flex-col-reverse",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
      evenly: "justify-evenly",
    },
    gap: {
      none: "gap-0",
      sm: "gap-2",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
    },
    padding: {
      none: "p-0",
      sm: "p-3",
      md: "p-6",
      lg: "p-8",
      xl: "p-12",
    },
    columns: {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    },
  },
  defaultVariants: {
    variant: "transparent",
    display: "flex",
    direction: "col",
    align: "stretch",
    justify: "start",
    gap: "md",
    padding: "none",
  },
});

export interface LayoutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof layoutVariants> {
  asChild?: boolean;
  container?: boolean;
  animation?: keyof typeof entranceAnimations;
  header?: React.ReactNode;
  sidebar?: React.ReactNode;
  footer?: React.ReactNode;
  forceMobile?: boolean;
}

const Layout = React.forwardRef<HTMLDivElement, LayoutProps>(
  (
    {
      className,
      variant,
      display,
      direction,
      align,
      justify,
      gap,
      padding,
      columns,
      container = false,
      asChild = false,
      animation = "none",
      header,
      sidebar,
      footer,
      forceMobile = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "div";
    const layoutRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      if (!layoutRef.current || animation === "none") return;
      entranceAnimations[animation]?.(layoutRef.current);
    }, [animation]);

    const hasShellSlots = Boolean(header || sidebar || footer);

    return (
      <Comp
        ref={(node) => {
          layoutRef.current = node as HTMLDivElement;
          if (typeof ref === "function") ref(node as HTMLDivElement);
          else if (ref)
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
        }}
        className={cn(
          hasShellSlots
            ? layoutVariants({
                variant,
                display: "flex",
                direction: "col",
                gap: "none",
                padding: "none",
              })
            : layoutVariants({
                variant,
                display,
                direction: display === "grid" ? undefined : direction,
                align,
                justify,
                gap,
                padding,
                columns: display === "grid" ? columns : undefined,
              }),
          container && "max-w-7xl mx-auto",
          hasShellSlots && "overflow-hidden",
          className
        )}
        {...props}
      >
        {hasShellSlots ? (
          <>
            {header && (
              <header className="w-full border-b border-current/15 px-6 py-4">
                {header}
              </header>
            )}
            <div
              className={
                forceMobile
                  ? "flex flex-1 flex-col"
                  : "flex flex-1 flex-col md:flex-row"
              }
            >
              {sidebar && (
                <aside
                  className={
                    forceMobile
                      ? "w-full shrink-0 border-b border-current/15 p-4"
                      : "w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-current/15 p-4"
                  }
                >
                  {sidebar}
                </aside>
              )}
              <main
                className={cn(
                  "flex-1",
                  layoutVariants({
                    display,
                    direction: display === "grid" ? undefined : direction,
                    align,
                    justify,
                    gap,
                    padding: padding ?? "md",
                    columns: display === "grid" ? columns : undefined,
                  })
                )}
              >
                {children}
              </main>
            </div>
            {footer && (
              <footer className="w-full border-t border-current/15 px-6 py-4">
                {footer}
              </footer>
            )}
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);

Layout.displayName = "Layout";

export { Layout, layoutVariants };
