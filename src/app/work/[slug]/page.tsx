import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { BtsGallery } from "@/components/work/bts-gallery";
import { BtsClips } from "@/components/work/bts-clips";
import { WorkGearList } from "@/components/work/work-gear-list";
import { getWorkProject, workProjects } from "@/lib/content/work";

interface WorkProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return workProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: WorkProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getWorkProject(slug);
  return {
    title: project ? `${project.title} (${project.client}): Behind the Scenes` : "Project Not Found",
    description: project?.summary,
    ...(project && { alternates: { canonical: `/work/${project.slug}` } }),
    openGraph: project ? { images: [project.cover] } : undefined,
  };
}

export default async function WorkProjectPage({ params }: WorkProjectPageProps) {
  const { slug } = await params;
  const project = getWorkProject(slug);
  if (!project) notFound();

  const index = workProjects.findIndex((p) => p.slug === project.slug);
  const prev = workProjects[(index - 1 + workProjects.length) % workProjects.length];
  const next = workProjects[(index + 1) % workProjects.length];

  const meta = [
    { label: project.productionType === "Music Video" ? "Artist" : "Client", value: project.client },
    { label: "Type", value: project.productionType },
    { label: "Location", value: project.location },
    { label: "Year", value: project.year },
  ];

  return (
    <>
      <Container className="pt-10 sm:pt-14">
        <p className="text-small mb-8">
          <Link href="/work" className="hover:text-foreground">
            Work
          </Link>
          <span className="mx-2 text-muted-foreground/50">/</span>
          <span className="text-foreground">{project.title}</span>
        </p>

        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Badge variant="technical">Behind the scenes · {project.productionType}</Badge>
            <h1 className="text-display mt-4">{project.title}</h1>
            <p className="text-body mt-5 max-w-2xl">{project.summary}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-4 lg:grid-cols-2">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-label">{m.label}</dt>
                <dd className="mt-1 text-sm font-medium">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      <Container width="full" className="mt-10 sm:mt-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted sm:aspect-[21/9]">
          {project.heroVideo ? (
            <video
              src={project.heroVideo.src}
              poster={project.heroVideo.poster}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
              aria-label={`${project.title}: ${project.heroVideo.caption}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <Image
              src={project.cover}
              alt={`${project.title} on set`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
        </div>
      </Container>

      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div>
            <p className="text-label mb-3">The story</p>
            <div className="flex flex-col gap-4">
              {project.story.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)} className="text-body text-lg leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {project.quote ? (
              <figure className="mt-10 border-l-2 border-brand pl-6">
                <Quote className="size-6 text-brand" strokeWidth={1.5} />
                <blockquote className="text-h3 mt-3">{project.quote.text}</blockquote>
                <figcaption className="text-small mt-3">{project.quote.author}</figcaption>
              </figure>
            ) : null}

            {project.credits.length > 0 ? (
              <div className="mt-12">
                <p className="text-label mb-4">Credits</p>
                <dl className="grid grid-cols-1 border-t border-border sm:grid-cols-2">
                  {project.credits.map((c) => (
                    <div
                      key={c.role}
                      className="flex justify-between gap-4 border-b border-border py-3 sm:odd:pr-6 sm:even:pl-6"
                    >
                      <dt className="text-small">{c.role}</dt>
                      <dd className="text-sm font-medium">{c.name}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <WorkGearList project={project} />
          </aside>
        </div>
      </Container>

      <section className="border-t border-border py-14 sm:py-20">
        <Container width="full">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-label">From the set</p>
              <h2 className="text-h2 mt-2">Behind the scenes</h2>
            </div>
            <p className="text-small">{project.gallery.length} photos</p>
          </div>
          <BtsGallery images={project.gallery} />
        </Container>
      </section>

      {project.videos && project.videos.length > 0 ? (
        <section className="border-t border-border py-14 sm:py-20">
          <Container width="full">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-label">Rolling</p>
                <h2 className="text-h2 mt-2">BTS clips</h2>
              </div>
              <p className="text-small">{project.videos.length} clips</p>
            </div>
            <BtsClips clips={project.videos} />
          </Container>
        </section>
      ) : null}

      <nav className="grid border-t border-border sm:grid-cols-2" aria-label="More projects">
        {[
          { p: prev, dir: "Previous" as const },
          { p: next, dir: "Next" as const },
        ].map(({ p, dir }) => (
          <Link
            key={dir}
            href={`/work/${p.slug}`}
            className={`group relative flex min-h-44 items-end overflow-hidden p-6 sm:p-10 ${
              dir === "Next" ? "sm:justify-end sm:text-right" : ""
            }`}
          >
            <Image
              src={p.cover}
              alt=""
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover opacity-40 transition-all duration-700 group-hover:scale-105 group-hover:opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
            <div className="relative text-white">
              <p className="flex items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase sm:inline-flex">
                {dir === "Previous" ? <ArrowLeft className="size-3.5" /> : null}
                {dir} project
                {dir === "Next" ? <ArrowRight className="size-3.5" /> : null}
              </p>
              <p className="text-h3 mt-2">{p.title}</p>
            </div>
          </Link>
        ))}
      </nav>
    </>
  );
}
