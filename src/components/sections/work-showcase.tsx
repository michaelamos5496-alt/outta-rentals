"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Camera, ChevronLeft, ChevronRight } from "lucide-react";

import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { AutoplayVideo } from "@/components/ui/autoplay-video";
import { SlideIndicators, scrollToSlide, useSlideIndex } from "@/components/ui/slide-indicators";
import { getProductBySlug } from "@/lib/catalogue";
import { workProjects, type WorkProject } from "@/lib/content/work";

/**
 * Homepage "Shot on OUTTA" slider of real BTS shoots (newest first, up to 6):
 * one full-width slide at a time on every screen size — swipe on touch,
 * arrows + dots on desktop.
 */
function WorkShowcase() {
  const shown = workProjects.slice(0, 6);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const active = useSlideIndex(scrollRef, shown.length);

  if (shown.length === 0) return null;
  const go = (i: number) => scrollToSlide(scrollRef, (i + shown.length) % shown.length);

  return (
    <Section className="border-t border-border">
      <div className="flex flex-col items-center gap-4 text-center">
        <Heading level="h2" eyebrow="Behind the scenes">
          Shot on OUTTA.
        </Heading>
        <p className="text-body max-w-md">
          Real sets, real crews, our kit. See what productions shot with
          OUTTA gear, then rent the exact setup.
        </p>
      </div>

      <div className="relative mt-10">
        <div
          ref={scrollRef}
          className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl"
          aria-roledescription="carousel"
          aria-label="Productions shot on OUTTA"
        >
          {shown.map((p, i) => (
            <div
              key={p.slug}
              className="w-full shrink-0 snap-center"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${shown.length}: ${p.title}`}
            >
              <ShowcaseSlide project={p} priority={i === 0} />
            </div>
          ))}
        </div>

        {shown.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(active - 1)}
              className="absolute top-1/2 left-4 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-md transition hover:bg-white sm:flex"
              aria-label="Previous production"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              className="absolute top-1/2 right-4 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-md transition hover:bg-white sm:flex"
              aria-label="Next production"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        ) : null}
      </div>

      <SlideIndicators count={shown.length} active={active} onSelect={go} className="mt-5" />

      <div className="mt-8 flex justify-center">
        <Button asChild variant="outline">
          <Link href="/work">
            See all productions <ArrowRight />
          </Link>
        </Button>
      </div>
    </Section>
  );
}

function ShowcaseSlide({ project, priority }: { project: WorkProject; priority: boolean }) {
  const gear = project.equipmentUsed
    .map((e) => getProductBySlug(e.productSlug)?.name)
    .filter(Boolean)
    .slice(0, 3)
    .join(" · ");

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-muted sm:aspect-[21/9]"
    >
      {project.heroVideo ? (
        <AutoplayVideo
          src={project.heroVideo.src}
          poster={project.heroVideo.poster}
          alt={`${project.title} behind the scenes`}
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <Image
          src={project.cover}
          alt={`${project.title} behind the scenes`}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

      <div className="pointer-events-none absolute top-4 right-4 left-4 flex items-start justify-between">
        <span className="rounded-sm bg-black/50 px-2 py-1 font-mono text-[0.6875rem] tracking-[0.08em] text-white uppercase backdrop-blur-sm">
          {project.productionType}
        </span>
        <span className="flex size-10 items-center justify-center rounded-full bg-white text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white sm:p-10 sm:px-20">
        <p className="font-mono text-xs tracking-[0.08em] text-white/70 uppercase">
          {project.client} · {project.location} · {project.year}
        </p>
        <h3 className="text-h1 mt-2">{project.title}</h3>
        <p className="mt-3 hidden max-w-xl text-white/80 sm:block">{project.summary}</p>
        {gear ? (
          <p className="mt-3 flex items-center gap-1.5 text-sm text-white/70">
            <Camera className="size-3.5 shrink-0" />
            {gear}
          </p>
        ) : null}
      </div>
    </Link>
  );
}

export { WorkShowcase };
