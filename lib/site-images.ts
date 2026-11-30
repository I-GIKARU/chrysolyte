import { IMAGES } from "@/lib"

export type SiteImage = {
  src: string
  alt: string
  caption?: string
}

type PublicPlacement = {
  url: string
  alt?: string
  caption?: string | null
  position: number
  updated_at: string
}

type PublicSiteResponse = {
  placements?: Record<string, PublicPlacement[]>
}

export type SiteImages = {
  logo: string
  hero: SiteImage
  interior: SiteImage
  structure: SiteImage
  roomFormation: SiteImage
  fitout: SiteImage
  completion: SiteImage
  flyer: SiteImage
  processGallery: SiteImage[]
  servicesGallery: SiteImage[]
  aboutGallery: SiteImage[]
}

const API_URL =
  process.env.PUBLIC_SITE_IMAGES_URL ??
  "https://chrysolyt.com/api/projects/public/site-images"

const FALLBACK = {
  hero: {
    src: IMAGES.heroResidential,
    alt: "Completed CHRYSOLYTE residential project",
  },
  interior: {
    src: IMAGES.entryInterior,
    alt: "Refined entry interior detail",
  },
  structure: {
    src: IMAGES.underConstruction,
    alt: "Multi-storey building under construction",
  },
  roomFormation: {
    src: IMAGES.interiorMasonry,
    alt: "Interior masonry and room formation on site",
  },
  fitout: {
    src: IMAGES.kitchenInstall,
    alt: "Kitchen installation in progress",
  },
  completion: {
    src: IMAGES.heroResidential,
    alt: "Completed house front elevation",
  },
  flyer: {
    src: IMAGES.flyerFloorPlan,
    alt: "CHRYSOLYTE architectural flyer showing a floor plan",
  },
  villaRender: {
    src: IMAGES.villaRender,
    alt: "Country villa concept render",
  },
  houseElevation: {
    src: IMAGES.houseElevation,
    alt: "House project nearing completion, before external works",
  },
} satisfies Record<string, SiteImage>

function toImage(item: PublicPlacement, fallbackAlt: string): SiteImage {
  return {
    src: item.url,
    alt: item.alt?.trim() || item.caption?.trim() || fallbackAlt,
    caption: item.caption?.trim() || undefined,
  }
}

function pick(
  placements: Record<string, PublicPlacement[]>,
  tag: string,
  fallback: SiteImage
): SiteImage {
  const item = placements[tag]?.[0]
  return item ? toImage(item, fallback.alt) : fallback
}

function pickGallery(
  placements: Record<string, PublicPlacement[]>,
  tag: string,
  fallback: SiteImage[]
): SiteImage[] {
  const items = placements[tag]
  if (!items?.length) return fallback
  return items.map((item, index) =>
    toImage(item, fallback[index % fallback.length]?.alt ?? "CHRYSOLYTE project")
  )
}

async function loadPlacements(): Promise<Record<string, PublicPlacement[]>> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return {}
    const body = (await response.json()) as PublicSiteResponse
    return body.placements ?? {}
  } catch {
    // The marketing site must still render if the API or storage is down.
    return {}
  }
}

/**
 * Images published through the portal's media library.
 *
 * `GET /api/projects/public/site-images` is public and returns every
 * `public_site` placement grouped by tag. Each slot falls back to the
 * bundled image so a missing upload never leaves a blank page.
 */
export async function getSiteImages(): Promise<SiteImages> {
  const placements = await loadPlacements()

  const completion = pick(placements, "public.completion", FALLBACK.completion)
  const interior = pick(placements, "public.interior", FALLBACK.interior)

  return {
    logo: placements["public.logo"]?.[0]?.url ?? IMAGES.logo,
    hero: pick(placements, "public.hero", FALLBACK.hero),
    interior,
    structure: pick(placements, "public.structure", FALLBACK.structure),
    roomFormation: pick(
      placements,
      "public.room_formation",
      FALLBACK.roomFormation
    ),
    fitout: pick(placements, "public.fitout", FALLBACK.fitout),
    completion,
    flyer: pick(placements, "public.flyer", FALLBACK.flyer),
    processGallery: pickGallery(placements, "public.process_gallery", [
      completion,
      FALLBACK.houseElevation,
    ]),
    servicesGallery: pickGallery(placements, "public.services_gallery", [
      pick(placements, "public.villa_render", FALLBACK.villaRender),
      interior,
    ]),
    aboutGallery: (placements["public.about_gallery"] ?? []).map((item) =>
      toImage(item, "CHRYSOLYTE studio detail")
    ),
  }
}
