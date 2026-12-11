import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { AiStoryReel } from "@/components/ai-story-reel"
import { CtaBand } from "@/components/cta-band"
import { ProjectGallery } from "@/components/project-gallery"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { getProject, projects } from "@/lib/projects"
import { pageMetadata } from "@/lib/page-metadata"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: "Project not found" }
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  })
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(currentIndex + 1) % projects.length] ?? project
  const gallery = project.gallery ?? []
  const storyReels = project.storyReels ?? []

  return (
    <>
      <div className="border-b border-border/60">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            All projects
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {project.category} / {project.year}
          </span>
        </div>
      </div>

      {gallery.length > 0 ? (
        <ProjectGallery images={gallery} client={project.client} />
      ) : (
        <div className="border-b border-border/60">
          <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt=""
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      )}

      {storyReels.length > 0 ? (
        <AiStoryReel reels={storyReels} client={project.client} />
      ) : null}

      <header className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
              {project.index} / {project.client}
            </p>
            <h1 className="mt-4 max-w-[18ch] text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
            {project.url ? (
              <Button asChild variant="outline" className="mt-6">
                <a href={project.url} target="_blank" rel="noreferrer">
                  Open project
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            ) : null}
          </Reveal>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        <div className="lg:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Case study
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
            {project.index}
          </p>
        </div>
        <div className="space-y-12 lg:col-span-9">
          <section>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              01 / Challenge
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed">{project.challenge}</p>
          </section>
          <section>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              02 / Approach
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed">{project.approach}</p>
          </section>
          <section>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              03 / Result
            </h2>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed">{project.result}</p>
          </section>
          <section>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">
              Tools
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10 lg:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Next project
            </p>
            <Link
              href={`/projects/${next.slug}`}
              className="mt-2 inline-block text-xl font-semibold tracking-tight hover:text-primary"
            >
              {next.title}
            </Link>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/projects">All projects</Link>
          </Button>
        </div>
      </div>

      <CtaBand
        title="Building something similar?"
        description="Send a short note about the product and we can talk scope."
        secondary={null}
      />
    </>
  )
}
