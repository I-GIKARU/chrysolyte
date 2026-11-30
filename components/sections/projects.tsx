import Image from "next/image"
import { Card } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import type { SiteImage } from "@/lib/site-images"
import { cn } from "@/lib/utils"

interface Stage {
  number: string
  image: string
  alt: string
  label: string
  body: string
}

const STAGE_META = [
  {
    number: "01",
    label: "Structure",
    body: "Frame, slabs and enclosure taken up floor by floor.",
  },
  {
    number: "02",
    label: "Room formation",
    body: "Internal masonry sets out how each space will be used.",
  },
  {
    number: "03",
    label: "Fit-out",
    body: "Joinery, services and finishes installed on site.",
  },
] as const

const COMPLETION_META = {
  number: "04",
  label: "Completion",
  body: "Elevation, driveway and landscape resolved as one result.",
} as const

function StageBadge({ number }: { number: string }) {
  return (
    <span
      aria-hidden
      className="inline-flex size-9.5 items-center justify-center rounded-full border border-white/10 bg-white/8 font-bold backdrop-blur-sm"
    >
      {number}
    </span>
  )
}

export function Projects({
  structure,
  roomFormation,
  fitout,
  completion,
}: {
  structure: SiteImage
  roomFormation: SiteImage
  fitout: SiteImage
  completion: SiteImage
}) {
  const stages: Stage[] = [
    { ...STAGE_META[0], image: structure.src, alt: structure.alt },
    { ...STAGE_META[1], image: roomFormation.src, alt: roomFormation.alt },
    { ...STAGE_META[2], image: fitout.src, alt: fitout.alt },
  ]
  const completionStage: Stage = {
    ...COMPLETION_META,
    image: completion.src,
    alt: completion.alt,
  }

  return (
    <section id="projects" className="py-section">
      <div className="site-container">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              One project,
              <br />
              from frame to finish.
            </>
          }
          lead="Most studios publish finished photography only. This is a single residential project followed through the stages in between structure, room formation, fit-out and completion."
        />

        <ol className="grid gap-4.5 md:grid-cols-3">
          {stages.map((stage, i) => (
            <li key={stage.number} className="h-full">
              <Reveal delay={i * 90} className="h-full">
                <Card
                  className={cn(
                    "group relative h-full min-h-56 gap-0 overflow-hidden md:min-h-72",
                    "rounded-3xl border-white/10 bg-[#111] py-0",
                    "shadow-(--shadow-panel)"
                  )}
                >
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="(max-width: 761px) 100vw, 33vw"
                    className={cn(
                      "object-cover transition-transform duration-600 ease-out",
                      "group-hover:scale-[1.04] motion-reduce:transition-none",
                      "motion-reduce:group-hover:scale-100"
                    )}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-[180deg] from-transparent from-35% to-[rgba(9,11,14,0.92)]"
                  />
                  <div className="absolute inset-x-5.5 bottom-5 z-2">
                    <StageBadge number={stage.number} />
                    <h3 className="mt-3 mb-1.5 text-[1.35rem] leading-[1.05] font-bold">
                      {stage.label}
                    </h3>
                    <p className="text-[0.95rem] text-[#c2ccd6]">
                      {stage.body}
                    </p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}

          <li className="h-full md:col-span-3">
            <Reveal delay={270} className="h-full">
              <Card
                className={cn(
                  "group relative min-h-60 gap-0 overflow-hidden md:min-h-80 lg:min-h-110",
                  "rounded-3xl border-white/10 bg-[#111] py-0",
                  "shadow-(--shadow-panel)"
                )}
              >
                <Image
                  src={completionStage.image}
                  alt={completionStage.alt}
                  fill
                  sizes="100vw"
                  className={cn(
                    "object-cover transition-transform duration-600 ease-out",
                    "group-hover:scale-[1.04] motion-reduce:transition-none",
                    "motion-reduce:group-hover:scale-100"
                  )}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-[180deg] from-transparent from-45% to-[rgba(9,11,14,0.92)]"
                />
                <div className="absolute inset-x-5.5 bottom-6 z-2 max-w-136 lg:inset-x-8.5">
                  <StageBadge number={completionStage.number} />
                  <h3 className="mt-3 mb-2 text-h2 font-bold">
                    {completionStage.label}
                  </h3>
                  <p className="text-base text-[#d6dde5]">
                    {completionStage.body}
                  </p>
                </div>
              </Card>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  )
}
