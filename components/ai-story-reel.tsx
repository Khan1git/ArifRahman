"use client"

import { useState } from "react"
import type { ProjectStoryReel } from "@/lib/projects"
import { cn } from "@/lib/utils"

type AiStoryReelProps = {
  reels: ProjectStoryReel[]
  client: string
}

export function AiStoryReel({ reels, client }: AiStoryReelProps) {
  const [active, setActive] = useState(0)
  if (reels.length === 0) return null

  const current = reels[active] ?? reels[0]

  return (
    <section
      aria-label={`${client} AI story demos`}
      className="border-b border-border/60 bg-secondary/20"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
              Watch the loop
            </p>
            <h2 className="mt-3 max-w-[22ch] text-2xl font-semibold tracking-tight sm:text-3xl">
              How the AI chats — and actually does the work.
            </h2>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
              Short SVG demos. Clients see ask → JSON → approve → record saved.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {reels.map((reel, index) => (
              <button
                key={reel.src}
                type="button"
                onClick={() => setActive(index)}
                className={cn(
                  "rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                  index === active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                {String(index + 1).padStart(2, "0")} / {reel.title}
              </button>
            ))}
          </div>
        </div>

        <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-[#0b1220]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              {current.title} · autoplay loop
            </span>
          </div>
          <div className="relative aspect-[960/620] w-full bg-[#0b1220]">
            <object
              key={current.src}
              data={current.src}
              type="image/svg+xml"
              aria-label={current.caption}
              className="absolute inset-0 h-full w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.caption}
                className="h-full w-full object-contain"
              />
            </object>
          </div>
          <figcaption className="border-t border-white/10 px-4 py-4 text-sm text-white/70">
            {current.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
