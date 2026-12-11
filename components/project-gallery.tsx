"use client"

type ProjectGalleryProps = {
  images: string[]
  client: string
}

export function ProjectGallery({ images, client }: ProjectGalleryProps) {
  if (images.length === 0) return null

  const svgHeavy = images.every((src) => src.endsWith(".svg"))

  return (
    <section aria-label={`${client} product screens`} className="border-y border-border/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 lg:px-8">
        <div
          className={
            svgHeavy
              ? "grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              : "flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-5"
          }
        >
          {images.map((src, index) => {
            const isSvg = src.endsWith(".svg")
            return (
              <figure
                key={src}
                className={
                  isSvg
                    ? "overflow-hidden rounded-xl border border-border bg-card"
                    : "w-[46vw] max-w-[220px] shrink-0 overflow-hidden rounded-xl border border-border bg-card sm:w-[30vw] md:max-w-none md:w-auto"
                }
              >
                {isSvg ? (
                  <object
                    data={src}
                    type="image/svg+xml"
                    aria-label={`${client} UI`}
                    className="aspect-[16/10] w-full bg-[#F4F5F7]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt=""
                      className="aspect-[16/10] w-full object-contain object-top"
                    />
                  </object>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt=""
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="aspect-[9/19] w-full object-cover object-top"
                  />
                )}
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
