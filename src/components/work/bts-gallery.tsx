"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { WorkImage } from "@/lib/content/work";
import { MobileSlider } from "@/components/work/mobile-slider";

/**
 * Masonry grid of behind-the-scenes photos. Clicking one opens a full-screen
 * viewer with arrow-key / swipe-free button navigation and Esc to close.
 */
const PHOTO_BATCH = 9;

export function BtsGallery({ images }: { images: WorkImage[] }) {
  const [open, setOpen] = React.useState<number | null>(null);
  // Desktop grid shows photos in batches; phones use the slider (all photos).
  const [shown, setShown] = React.useState(PHOTO_BATCH);

  const close = React.useCallback(() => setOpen(null), []);
  const step = React.useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  React.useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : images[open];

  return (
    <>
      {/* Phones: one photo at a time, swipeable. */}
      <MobileSlider label="Behind-the-scenes photos">
        {images.map((img, i) => (
          <button
            key={`m-${img.src}-${i}`}
            type="button"
            onClick={() => setOpen(i)}
            className="relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-muted"
            aria-label={`View photo: ${img.alt}`}
          >
            <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-cover" />
            {img.caption ? (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-left text-sm font-medium text-white">
                {img.caption}
              </span>
            ) : null}
          </button>
        ))}
      </MobileSlider>

      {/* sm and up: masonry grid. */}
      <div className="hidden gap-3 sm:block sm:columns-2 lg:columns-3 [&>*]:mb-3">
        {images.slice(0, shown).map((img, i) => {
          // Real photos carry their own size; placeholders alternate shapes.
          const tall = img.width && img.height ? img.height > img.width : i % 3 === 1;
          return (
          <button
            key={`${img.src}-${i}`}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl bg-muted focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            aria-label={`View photo: ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width ?? 1200}
              height={img.height ?? (tall ? 1500 : 800)}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                img.width && img.height ? "" : tall ? "aspect-[4/5]" : "aspect-[3/2]"
              }`}
            />
            {img.caption ? (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-left text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {img.caption}
              </span>
            ) : null}
          </button>
          );
        })}
      </div>
      {shown < images.length ? (
        <div className="mt-8 hidden justify-center sm:flex">
          <Button variant="outline" onClick={() => setShown((n) => n + PHOTO_BATCH)}>
            <Plus />
            View more
            <span className="text-muted-foreground">({images.length - shown} more photos)</span>
          </Button>
        </div>
      ) : null}

      <AnimatePresence>
        {current ? (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[100] flex flex-col bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="flex items-center justify-between p-4 text-white/80">
              <span className="font-mono text-xs tracking-[0.08em]">
                {String((open ?? 0) + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={close}
                className="rounded-full p-2 hover:bg-white/10"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
              <motion.div
                key={open}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>

              {images.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/80"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/80"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              ) : null}
            </div>

            <p className="min-h-14 p-4 text-center text-sm text-white/80">
              {current.caption ?? current.alt}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
