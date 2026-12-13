import { Slot } from "@radix-ui/react-slot";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";

const navbarVariants = cva(
  "w-full flex items-center justify-between px-6 rounded-md border border-gray-200 transition-all relative",
  {
    variants: {
      variant: {
        dark: "bg-slate-900 text-white border-slate-700",
        light: "bg-white text-gray-800 shadow-sm",
        primary: "bg-indigo-600 text-white border-indigo-500",
        glass:
          "backdrop-blur-md bg-white/10 text-white border border-white/20 shadow-sm",
      },
      size: {
        default: "h-16",
        sm: "h-12 text-sm",
        lg: "h-20",
        xl: "h-24 text-lg",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "default",
    },
  }
);

export interface NavbarLink {
  label: string;
  href: string;
  active?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface NavbarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof navbarVariants> {
  asChild?: boolean;
  animation?: keyof typeof entranceAnimations;
  hoverAnimation?: keyof typeof hoverAnimations;
  logo?: React.ReactNode;
  links?: NavbarLink[];
  actions?: React.ReactNode;
  sticky?: boolean;
  forceMobile?: boolean;
}

const Navbar = forwardRef<HTMLElement, NavbarProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      animation = "fadeIn",
      hoverAnimation = "none",
      logo = "EaseUI",
      links = [],
      actions,
      sticky = false,
      forceMobile = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "nav";
    const navbarRef = useRef<HTMLElement | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
      if (!navbarRef.current || animation === "none") return;
      entranceAnimations[animation]?.(navbarRef.current);
    }, [animation]);

    const handleMouseEnter = () => {
      if (!navbarRef.current || hoverAnimation === "none") return;
      hoverAnimations[hoverAnimation]?.(navbarRef.current);
    };

    const handleMouseLeave = () => {
      if (!navbarRef.current || hoverAnimation === "none") return;
      gsap.to(navbarRef.current, {
        scale: 1,
        rotation: 0,
        y: 0,
        duration: 0.15,
      });
    };

    return (
      <Comp
        ref={(node) => {
          navbarRef.current = node as HTMLElement;
          if (typeof ref === "function") ref(node as HTMLElement);
          else if (ref)
            (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        className={cn(
          navbarVariants({ variant, size }),
          sticky && "sticky top-0 z-40",
          className
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children ? (
          children
        ) : (
          <>
            <div className="font-bold text-lg tracking-tight shrink-0">
              {logo}
            </div>

            {links.length > 0 && (
              <div
                className={
                  forceMobile ? "hidden" : "hidden md:flex items-center gap-6"
                }
              >
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={link.onClick}
                    className={cn(
                      "text-sm font-medium transition-opacity hover:opacity-80 whitespace-nowrap",
                      link.active &&
                        "underline underline-offset-4 font-semibold"
                    )}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            <div className="flex items-center gap-3">
              {actions && (
                <div
                  className={
                    forceMobile
                      ? "hidden"
                      : "hidden md:flex items-center gap-2"
                  }
                >
                  {actions}
                </div>
              )}

              {(links.length > 0 || actions) && (
                <button
                  type="button"
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((prev) => !prev)}
                  className={cn(
                    "p-1.5 rounded-md hover:bg-black/10 transition-colors cursor-pointer",
                    !forceMobile && "md:hidden"
                  )}
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              )}
            </div>

            {mobileOpen && (
              <div
                className={cn(
                  "absolute top-full left-0 right-0 mt-2 p-4 rounded-md border flex flex-col gap-3 z-50 shadow-lg",
                  !forceMobile && "md:hidden",
                  variant === "dark"
                    ? "bg-slate-900 text-white border-slate-700"
                    : variant === "primary"
                    ? "bg-indigo-600 text-white border-indigo-500"
                    : "bg-white text-gray-800 border-gray-200 dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700"
                )}
              >
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      link.onClick?.(e);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "text-sm font-medium py-1 transition-opacity hover:opacity-80",
                      link.active &&
                        "underline underline-offset-4 font-semibold"
                    )}
                  >
                    {link.label}
                  </a>
                ))}
                {actions && (
                  <div className="pt-2 border-t border-current/15">
                    {actions}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </Comp>
    );
  }
);

Navbar.displayName = "Navbar";

export { Navbar, navbarVariants };
