"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";

import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { slideUp, viewportOnce } from "@/lib/motion";
import { workProjects, type WorkProject } from "@/lib/content/work";
import { cn } from "@/lib/utils";

const ALL = "All";

function ProjectCard({ project, featured = false }: { project: WorkProject; featured?: boolean }) {
  const gearCount = project.equipmentUsed.reduce((n, e) => n + e.quantity, 0);
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-2xl bg-muted",
        featured ? "aspect-[4/5] sm:aspect-[21/9]" : "aspect-[4/5] sm:aspect-[4/3]"
      )}
    >
      <Image
        src={project.cover}
        alt={`${project.title} behind the scenes`}
        fill
        priority={featured}
        sizes={featured ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

      <div className="absolute top-4 right-4 left-4 flex items-start justify-between">
        <span className="rounded-sm bg-black/50 px-2 py-1 font-mono text-[0.6875rem] tracking-[0.08em] text-white uppercase backdrop-blur-sm">
          {project.productionType}
        </span>
        <span className="flex size-10 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:opacity-100 sm:-translate-y-1 sm:group-hover:translate-y-0">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className={cn("absolute inset-x-0 bottom-0 text-white", featured ? "p-6 sm:p-10" : "p-5 sm:p-6")}>
        <p className="font-mono text-xs tracking-[0.08em] text-white/70 uppercase">
          {project.client} · {project.year}
        </p>
        <h2 className={cn("mt-2", featured ? "text-h1" : "text-h3")}>{project.title}</h2>
        {featured ? <p className="mt-3 hidden max-w-xl text-white/80 sm:block">{project.summary}</p> : null}
        <p className="mt-3 flex items-center gap-4 text-sm text-white/70">
          <span className="flex items-center gap-1.5">
            <Camera className="size-3.5" />
            {gearCount} {gearCount === 1 ? "item" : "items"} of kit
          </span>
          <span>{project.gallery.length} photos</span>
          {project.videos?.length ? <span>{project.videos.length} clips</span> : null}
        </p>
      </div>
    </Link>
  );
}

export default function WorkPage() {
  const types = React.useMemo(
    () => [ALL, ...Array.from(new Set(workProjects.map((p) => p.productionType)))],
    []
  );
  const [filter, setFilter] = React.useState(ALL);
  const visible = filter === ALL ? workProjects : workProjects.filter((p) => p.productionType === filter);
  const [featured, ...rest] = visible;

  return (
    <>
      <Section spacing="compact" className="pt-16 sm:pt-20">
        <div className="text-center">
          <Heading level="display" eyebrow="Behind the scenes">
            Shot on OUTTA.
          </Heading>
          <p className="text-body mx-auto mt-6 max-w-xl">
            Real sets, real crews, our kit. See what productions shot with
            OUTTA gear, then rent the exact setup they used.
          </p>
          <p className="text-small mx-auto mt-3 max-w-xl">
            Entries titled &ldquo;Sample Project&rdquo; are placeholders for illustration.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by production type">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={filter === t}
              onClick={() => setFilter(t)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                filter === t
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </Section>

      <Section spacing="none" containerWidth="full" className="pb-20 sm:pb-28">
        <AnimatePresence mode="popLayout">
          {featured ? (
            <motion.div
              key={`featured-${featured.slug}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard project={featured} featured />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {rest.length > 0 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {rest.map((project, i) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : null}
      </Section>

      <Section spacing="compact" className="border-t border-border">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideUp()}
          className="flex flex-col items-center gap-6 text-center"
        >
          <Badge variant="technical">#ShotOnOUTTA</Badge>
          <h2 className="text-h2 max-w-2xl">Shot something with our kit?</h2>
          <p className="text-body max-w-xl">
            Send us your behind-the-scenes photos and we&rsquo;ll feature your
            production here, with full credits for you and your crew.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Send us your BTS</Link>
          </Button>
        </motion.div>
      </Section>
    </>
  );
}
