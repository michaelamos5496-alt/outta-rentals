"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * A sealed OUTTA envelope: click it and the flap folds back and the letter
 * rises out. The layers stack back → open flap → letter → pocket, so the
 * letter's lower edge always sits inside the envelope. Transitions are
 * dropped for reduced-motion users; the end state is the same.
 */
function EnvelopeAndLetter({ onClose }: { onClose: () => void }) {
  const [opened, setOpened] = React.useState(false);
  const letterRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // The button that had focus is gone — hand focus to the letter.
    if (opened) letterRef.current?.focus({ preventScroll: true });
  }, [opened]);

  return (
    <div className="relative isolate">
      <div
        className={cn(
          "relative z-20 grid px-[5%] transition-[grid-template-rows] duration-1000 ease-outta motion-reduce:transition-none",
          opened ? "grid-rows-[1fr] delay-400" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            ref={letterRef}
            tabIndex={-1}
            inert={!opened}
            className="rounded-t-lg bg-[#fffdf7] px-4 pt-5 pb-[21%] text-[#1c1c1c] outline-none sm:px-8 sm:pt-9 sm:pb-[22%]"
          >
            <h2 className="pr-4 text-lg sm:pr-6 sm:text-2xl leading-tight font-semibold text-balance text-[#b3202a]">
              Merry Christmas &amp; a Happy New Year
            </h2>
            <div className="mt-3 flex flex-col gap-2 text-[12px] leading-normal sm:mt-4 sm:gap-3 sm:text-[0.95rem] sm:leading-relaxed">
              <p>
                Thank you for trusting us with your shoots, your stories and your big ideas this
                year. It means a lot to be part of what you create.
              </p>
              <p>
                We wish you and your loved ones a Christmas full of joy, rest and good company, and
                a new year of bright ideas and beautiful frames.
              </p>
              <p className="font-medium">With love, all of us at OUTTA RENTALS</p>
            </div>
            <div className="mt-4 flex gap-1 sm:mt-5 sm:gap-2">
              <Button type="button" className="h-10 px-3 text-[12px] sm:h-11 sm:px-5 sm:text-sm" onClick={onClose}>
                Merry Christmas!
              </Button>
              <Button asChild variant="ghost" className="h-10 px-2 text-[12px] sm:h-11 sm:px-4 sm:text-sm">
                <Link href="/contact" onClick={onClose}>
                  Contact us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Holds the envelope's space; the layers below are anchored to the
          bottom of the wrapper so the letter can slot in between them. */}
      <div
        className={cn(
          // Tucks the letter's edge into the pocket before the letter starts to rise.
          "aspect-[8/5] w-full transition-[margin] duration-300 ease-outta motion-reduce:transition-none",
          opened ? "-mt-[18%]" : "mt-0"
        )}
      />

      {/* Back of the envelope */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-0 aspect-[8/5] rounded-xl bg-[#07200f]" />

      {/* Flap — folds back, then drops behind the letter */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 aspect-[8/5] perspective-[1200px]",
          opened ? "z-10 transition-[z-index] delay-300 duration-0" : "z-40"
        )}
      >
        <div
          className={cn(
            "h-[58%] origin-top transition-transform duration-600 ease-in-out motion-reduce:transition-none",
            opened && "transform-[rotateX(180deg)]"
          )}
        >
          <svg viewBox="0 0 800 290" preserveAspectRatio="none" className="size-full drop-shadow-md">
            <path d="M14 0H786Q800 0 790 12L428 278Q400 298 372 278L10 12Q0 0 14 0Z" fill="#17552f" />
          </svg>
        </div>
      </div>

      {/* Front pocket */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-30 aspect-[8/5]">
        <svg viewBox="0 0 800 500" className="size-full">
          <path d="M0 14Q0 0 14 8L400 100L786 8Q800 0 800 14V476Q800 500 776 500H24Q0 500 0 476Z" fill="#0d3a1e" />
        </svg>
        <Image
          src="/brand/outta-logo-dark.png"
          unoptimized
          alt=""
          width={595}
          height={225}
          className={cn(
            "absolute left-1/2 h-auto w-[30%] -translate-x-1/2 transition-[bottom] duration-600 motion-reduce:transition-none",
            opened ? "bottom-[28%]" : "bottom-[7%]"
          )}
        />
      </div>

      {/* Wax-seal style camera badge, and the click target over the lot */}
      {opened ? null : (
        <button
          type="button"
          onClick={() => setOpened(true)}
          className="group absolute inset-0 z-50 cursor-pointer rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-white"
        >
          <span className="absolute top-[54%] left-1/2 flex aspect-square w-[17%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition-transform group-hover:scale-110">
            <Image
              src="/brand/outta-favicon-christmas.png"
              unoptimized
              alt=""
              width={512}
              height={512}
              className="w-[68%]"
            />
          </span>
          <span className="absolute inset-x-0 top-[12%] text-center text-base font-semibold text-white sm:text-lg">
            Tap to open
          </span>
          <span className="sr-only"> your Christmas envelope</span>
        </button>
      )}
    </div>
  );
}

function ChristmasEnvelope({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        data-lenis-prevent
        className="block max-w-[min(calc(100%-3rem),270px)] bg-transparent p-0 ring-0 sm:max-w-[30rem] [@media(max-height:620px)]:max-h-dvh [@media(max-height:620px)]:overflow-y-auto [@media(max-height:620px)]:px-2 [@media(max-height:620px)]:py-4"
      >
        <DialogTitle className="sr-only">A Christmas message from {siteConfig.name}</DialogTitle>
        <DialogDescription className="sr-only">
          Open the envelope to read our Christmas wish.
        </DialogDescription>
        <EnvelopeAndLetter onClose={() => onOpenChange(false)} />
        <DialogClose asChild>
          <Button
            variant="secondary"
            size="icon"
            className="absolute -top-3 -right-2 z-10 [@media(max-height:620px)]:top-1 [@media(max-height:620px)]:right-0 size-10 rounded-full bg-white shadow-lg"
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

export { ChristmasEnvelope };
