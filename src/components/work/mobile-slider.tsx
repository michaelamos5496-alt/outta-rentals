"use client";

import * as React from "react";

import { useSlideIndex } from "@/components/ui/slide-indicators";
import { cn } from "@/lib/utils";

/**
 * Full-width, one-at-a-time swipe slider (scroll-snap) for phones, with a
 * "03 / 29" counter — used for a shoot's BTS photos and clips, where a row of
 * dots would be too long. Each slide is exactly the scroller's width (padding
 * inside the slide) so useSlideIndex's scrollLeft / width maths stays exact. Hidden from sm up; callers render their desktop grid
 * alongside it.
 */
export function MobileSlider({
  children,
  label,
  className,
}: {
  children: React.ReactNode[];
  label: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const active = useSlideIndex(ref, children.length);

  return (
    <div className={cn("sm:hidden", className)}>
      <div
        ref={ref}
        className="scrollbar-none -mx-5 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        aria-roledescription="carousel"
        aria-label={label}
      >
        {children.map((child, i) => (
          <div
            key={i}
            className="w-full shrink-0 snap-center px-5"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${children.length}`}
          >
            {child}
          </div>
        ))}
      </div>
      {children.length > 1 ? (
        <p className="mt-3 text-center font-mono text-xs tracking-[0.08em] text-muted-foreground" aria-live="polite">
          {String(active + 1).padStart(2, "0")} / {String(children.length).padStart(2, "0")}
          <span className="ml-2 text-muted-foreground/60">Swipe</span>
        </p>
      ) : null}
    </div>
  );
}
