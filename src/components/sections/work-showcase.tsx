"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Camera } from "lucide-react";

import { slideUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { AutoplayVideo } from "@/components/ui/autoplay-video";
import { getProductBySlug } from "@/lib/catalogue";
import { workProjects, type WorkProject } from "@/lib/content/work";
import { cn } from "@/lib/utils";

/** Homepage strip of real BTS shoots from /work (newest first, up to 3). */
function WorkShowcase() {
  const shown = workProjects.slice(0, 3);
  if (shown.length === 0) return null;
  const [lead, ...rest] = shown;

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

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer(0.08)}
        className="mt-10 flex flex-col gap-4"
      >
        <motion.div variants={slideUp()}>
          <ShowcaseCard project={lead} featured />
        </motion.div>
        {rest.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((p) => (
              <motion.div key={p.slug} variants={slideUp()}>
                <ShowcaseCard project={p} />
              </motion.div>
            ))}
          </div>
        ) : null}
      </motion.div>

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

function ShowcaseCard({ project, featured = false }: { project: WorkProject; featured?: boolean }) {
  const gear = project.equipmentUsed
    .map((e) => getProductBySlug(e.productSlug)?.name)
    .filter(Boolean)
    .slice(0, 3)
    .join(" · ");

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-2xl bg-muted",
        featured ? "aspect-[4/5] sm:aspect-[21/9]" : "aspect-[4/3]"
      )}
    >
      {featured && project.heroVideo ? (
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
          sizes={featured ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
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

      <div className={cn("pointer-events-none absolute inset-x-0 bottom-0 text-white", featured ? "p-6 sm:p-10" : "p-5")}>
        <p className="font-mono text-xs tracking-[0.08em] text-white/70 uppercase">
          {project.location} · {project.year}
        </p>
        <h3 className={cn("mt-2", featured ? "text-h1" : "text-h3")}>{project.title}</h3>
        {featured ? <p className="mt-3 hidden max-w-xl text-white/80 sm:block">{project.summary}</p> : null}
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
