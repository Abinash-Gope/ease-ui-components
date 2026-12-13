import React, { useCallback, useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";

const carouselVariants = cva(
  "relative overflow-hidden rounded-xl transition-all duration-300 select-none",
  {
    variants: {
      variant: {
        light: "bg-white text-gray-800 border border-gray-200 shadow-md",
        dark: "bg-slate-900 text-white border border-slate-700 shadow-lg",
        outline:
          "bg-transparent text-gray-800 border border-gray-300 dark:text-zinc-100 dark:border-zinc-700",
      },
      size: {
        sm: "w-full max-w-md",
        md: "w-full max-w-2xl",
        lg: "w-full max-w-4xl",
        full: "w-full",
      },
    },
    defaultVariants: {
      variant: "light",
      size: "md",
    },
  }
);

export interface CarouselProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof carouselVariants> {
  items?: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  loop?: boolean;
  animation?: keyof typeof entranceAnimations;
  hoverAnimation?: keyof typeof hoverAnimations;
  onSlideChange?: (index: number) => void;
}

const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      items,
      children,
      className,
      variant,
      size,
      autoPlay = false,
      interval = 4000,
      showArrows = true,
      showDots = true,
      loop = true,
      animation = "fadeIn",
      hoverAnimation = "none",
      onSlideChange,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const slides = items ?? React.Children.toArray(children);
    const total = slides.length;

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);

    const goToSlide = useCallback(
      (nextIndex: number) => {
        if (total === 0) return;
        const target = loop
          ? (nextIndex + total) % total
          : Math.max(0, Math.min(total - 1, nextIndex));
        setCurrentIndex(target);
        onSlideChange?.(target);
      },
      [total, loop, onSlideChange]
    );

    const handlePrev = useCallback(() => {
      goToSlide(currentIndex - 1);
    }, [currentIndex, goToSlide]);

    const handleNext = useCallback(() => {
      goToSlide(currentIndex + 1);
    }, [currentIndex, goToSlide]);

    useEffect(() => {
      if (!containerRef.current || animation === "none") return;
      entranceAnimations[animation]?.(containerRef.current);
    }, [animation]);

    useEffect(() => {
      if (!trackRef.current) return;
      gsap.to(trackRef.current, {
        xPercent: -currentIndex * 100,
        duration: 0.45,
        ease: "power3.out",
      });
    }, [currentIndex]);

    useEffect(() => {
      if (!autoPlay || isPaused || total <= 1) return;
      const timer = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, interval);
      return () => clearInterval(timer);
    }, [autoPlay, isPaused, interval, total, currentIndex, goToSlide]);

    const handleMouseEnter = () => {
      setIsPaused(true);
      if (!containerRef.current || hoverAnimation === "none") return;
      hoverAnimations[hoverAnimation]?.(containerRef.current);
    };

    const handleMouseLeave = () => {
      setIsPaused(false);
      if (!containerRef.current || hoverAnimation === "none") return;
      hoverAnimations.reset(containerRef.current);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
      onKeyDown?.(e);
    };

    if (total === 0) return null;

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
        }}
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(carouselVariants({ variant, size }), className)}
        {...props}
      >
        <div ref={trackRef} className="flex w-full">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className="w-full shrink-0"
              aria-hidden={idx !== currentIndex}
            >
              {slide}
            </div>
          ))}
        </div>

        {showArrows && total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              disabled={!loop && currentIndex === 0}
              onClick={handlePrev}
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full backdrop-blur-sm transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
                variant === "dark"
                  ? "bg-white/15 hover:bg-white/25 text-white"
                  : "bg-black/40 hover:bg-black/60 text-white"
              )}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              disabled={!loop && currentIndex === total - 1}
              onClick={handleNext}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full backdrop-blur-sm transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
                variant === "dark"
                  ? "bg-white/15 hover:bg-white/25 text-white"
                  : "bg-black/40 hover:bg-black/60 text-white"
              )}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {showDots && total > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => goToSlide(idx)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === currentIndex
                    ? "w-6 bg-indigo-500"
                    : variant === "dark"
                    ? "w-2 bg-white/40 hover:bg-white/70"
                    : "w-2 bg-gray-400/70 hover:bg-gray-600"
                )}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = "Carousel";

export { Carousel, carouselVariants };
