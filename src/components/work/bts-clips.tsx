"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { WorkVideo } from "@/lib/content/work";
import { MobileSlider } from "@/components/work/mobile-slider";

/**
 * BTS video clips. Tiles show a poster and only load the video when hovered
 * (muted preview) or opened, so a page of clips doesn't download every file
 * on load. Clicking opens a full-screen player with sound and controls.
 */
const CLIP_BATCH = 6;

export function BtsClips({ clips }: { clips: WorkVideo[] }) {
  const [open, setOpen] = React.useState<number | null>(null);
  // Desktop grid shows clips in batches; phones use the slider (all clips).
  const [shown, setShown] = React.useState(CLIP_BATCH);
  const close = React.useCallback(() => setOpen(null), []);
  const step = React.useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + clips.length) % clips.length)),
    [clips.length]
  );

  React.useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : clips[open];

  return (
    <>
      {/* Phones: one clip at a time, swipeable; tap to play. */}
      <MobileSlider label="Behind-the-scenes clips">
        {clips.map((clip, i) => (
          <ClipTile key={`m-${clip.src}`} clip={clip} onOpen={() => setOpen(i)} fixedAspect />
        ))}
      </MobileSlider>

      {/* sm and up: masonry grid. */}
      <div className="hidden gap-3 sm:block sm:columns-2 lg:columns-3 [&>*]:mb-3">
        {clips.slice(0, shown).map((clip, i) => (
          <ClipTile key={clip.src} clip={clip} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {shown < clips.length ? (
        <div className="mt-8 hidden justify-center sm:flex">
          <Button variant="outline" onClick={() => setShown((n) => n + CLIP_BATCH)}>
            <Plus />
            View more
            <span className="text-muted-foreground">({clips.length - shown} more clips)</span>
          </Button>
        </div>
      ) : null}

      <AnimatePresence>
        {current ? (
          <motion.div
            key="clip-viewer"
            role="dialog"
            aria-modal="true"
            aria-label="Video player"
            className="fixed inset-0 z-[100] flex flex-col bg-black/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="flex items-center justify-between p-4 text-white/80">
              <span className="font-mono text-xs tracking-[0.08em]">
                {String((open ?? 0) + 1).padStart(2, "0")} / {String(clips.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={close} className="rounded-full p-2 hover:bg-white/10" aria-label="Close">
                <X className="size-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-14" onClick={(e) => e.stopPropagation()}>
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                playsInline
                className="max-h-full max-w-full"
              />
              {clips.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/80"
                    aria-label="Previous clip"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/50 p-3 text-white hover:bg-black/80"
                    aria-label="Next clip"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              ) : null}
            </div>

            <p className="min-h-14 p-4 text-center text-sm text-white/80">{current.caption}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ClipTile({
  clip,
  onOpen,
  fixedAspect = false,
}: {
  clip: WorkVideo;
  onOpen: () => void;
  /** Same 4:5 frame for every clip (mobile slider) instead of its own shape. */
  fixedAspect?: boolean;
}) {
  const [preview, setPreview] = React.useState(false);
  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setPreview(true)}
      onMouseLeave={() => setPreview(false)}
      onFocus={() => setPreview(true)}
      onBlur={() => setPreview(false)}
      className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl bg-muted focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
      style={{ aspectRatio: fixedAspect ? "4 / 5" : `${clip.width} / ${clip.height}` }}
      aria-label={`Play clip: ${clip.caption}`}
    >
      <Image
        src={clip.poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
      {preview ? (
        <video
          src={clip.src}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <span className="pointer-events-none absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black transition-all duration-300 group-hover:scale-90 group-hover:opacity-0">
        <Play className="ml-0.5 size-5 fill-current" />
      </span>
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left text-sm font-medium text-white">
        <span>{clip.caption}</span>
        <span className="font-mono text-xs text-white/70">{clip.duration}</span>
      </span>
    </button>
  );
}
