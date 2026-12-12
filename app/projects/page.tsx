import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { featuredProjects, projects } from "@/lib/projects"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Shipped product work — Belti-Ai with Claude tool-calling, ZamaCafe POS, Spain citizenship study, MenuMate, and local news platforms — with UI galleries and AI flow demos.",
  path: "/projects",
})

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        index="05"
        label="Projects"
        title="Products I build — not just findings I report."
        description="Desktop apps, mobile study tools, menu discovery and local newsrooms. Each case study includes UI frames; Belti includes the Claude approve/save AI loop."
      />

      <section className="border-t border-border/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
            Featured
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40"
                >
                  <div className="aspect-[16/10] bg-secondary/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt=""
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      <span className="text-primary">{project.index}</span>
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h2 className="mt-3 text-xl font-semibold tracking-tight group-hover:text-primary sm:text-2xl">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground group-hover:text-primary">
                      Case study
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/20">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 lg:px-8 lg:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            All projects
          </p>
          <div className="mt-6 divide-y divide-border/60 border-y border-border/60">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group grid gap-2 py-5 sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-xs text-muted-foreground group-hover:text-primary">
                  {project.index}
                </span>
                <span className="min-w-0">
                  <span className="text-lg font-medium tracking-tight group-hover:text-primary">
                    {project.client}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {project.summary}
                  </span>
                </span>
                <ArrowUpRight
                  className="hidden size-4 text-muted-foreground group-hover:text-primary sm:block"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want a product build like these?"
        description="Tell me what you are shipping — desktop, mobile, or a local newsroom — and we can scope it on a short call."
        secondary={null}
      />
    </>
  )
}
