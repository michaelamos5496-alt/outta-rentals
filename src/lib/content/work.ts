import {
  finalCtaImage,
  heroProductImages,
  serviceImages,
  themeImages,
} from "@/lib/editorial-images";

export interface WorkEquipmentUsed {
  productSlug: string;
  quantity: number;
}

export interface WorkImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface WorkCredit {
  role: string;
  name: string;
}

export interface WorkProject {
  slug: string;
  title: string;
  productionType: string;
  client: string;
  location: string;
  year: string;
  /** One-line summary for cards and the page intro. */
  summary: string;
  /** Longer behind-the-scenes write-up. */
  story: string;
  cover: string;
  gallery: WorkImage[];
  credits: WorkCredit[];
  equipmentUsed: WorkEquipmentUsed[];
  quote?: { text: string; author: string };
}

/**
 * Placeholder BTS entries for layout and tone. No real clients or
 * productions are represented — every title, name and credit is a sample,
 * and every image is existing site photography standing in for real BTS.
 * `equipmentUsed` links to real catalogue slugs so the gear list can be
 * added to a kit, not just displayed as text.
 */
export const workProjects: WorkProject[] = [
  {
    slug: "sample-project-01",
    title: "Sample Project 01",
    productionType: "Commercial",
    client: "Client Name",
    location: "Studio, Accra",
    year: "2026",
    summary:
      "A brand campaign shot over three days with a full lighting package, built around a single hero product and a fast turnaround.",
    story:
      "The brief called for a clean, high-key look across multiple set changes in a single studio day. A two-camera setup with matched LED fixtures kept lighting continuity consistent between angles without slowing down the schedule.\n\nEverything was prepped and tested at OUTTA the day before, so the crew walked onto set with cards formatted, batteries charged and lenses cleaned.",
    cover: themeImages.commercial,
    gallery: [
      { src: themeImages.commercial, alt: "Crew lighting the hero product on set", caption: "Hero product setup" },
      { src: heroProductImages["aputure-600d"], alt: "Aputure 600d on a stand", caption: "Key light: Aputure 600d" },
      { src: serviceImages["production-support"], alt: "Crew reviewing a take", caption: "Playback between setups" },
      { src: heroProductImages["blackmagic-6k-pro"], alt: "Blackmagic 6K Pro rigged", caption: "A-cam build" },
      { src: serviceImages["prep-testing"], alt: "Camera prep on the bench" },
      { src: finalCtaImage, alt: "Wide shot of the studio set" },
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Director of Photography", name: "DP Name" },
      { role: "Gaffer", name: "Gaffer Name" },
      { role: "Production Company", name: "Production Co." },
    ],
    equipmentUsed: [
      { productSlug: "blackmagic-6k-pro", quantity: 1 },
      { productSlug: "canon-24-105mm", quantity: 1 },
      { productSlug: "aputure-600d", quantity: 2 },
    ],
    quote: {
      text: "Sample testimonial: the kit was prepped perfectly and we never lost time on set.",
      author: "DP Name, Director of Photography",
    },
  },
  {
    slug: "sample-project-02",
    title: "Sample Project 02",
    productionType: "Documentary",
    client: "Client Name",
    location: "On location",
    year: "2026",
    summary:
      "A long-form documentary supported with a lightweight, run-and-gun travel kit across multiple locations.",
    story:
      "With a small crew covering several locations over consecutive shoot days, the kit prioritized weight and battery life over size — a compact body, a matched prime set, and wireless audio that could be handed off between subjects quickly.",
    cover: themeImages.documentary,
    gallery: [
      { src: themeImages.documentary, alt: "Documentary crew on location", caption: "Day two, on the road" },
      { src: heroProductImages["sony-fx3"], alt: "Sony FX3 handheld rig", caption: "Sony FX3 run-and-gun build" },
      { src: heroProductImages["sigma-18-35mm"], alt: "Sigma 18-35mm lens", caption: "Sigma 18-35mm" },
      { src: themeImages.interview, alt: "Interview setup" },
      { src: serviceImages["delivery-collection"], alt: "Kit being loaded for travel" },
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Camera Operator", name: "Operator Name" },
      { role: "Sound Recordist", name: "Sound Name" },
    ],
    equipmentUsed: [
      { productSlug: "sony-fx3", quantity: 1 },
      { productSlug: "sigma-18-35mm", quantity: 1 },
    ],
  },
  {
    slug: "sample-project-03",
    title: "Sample Project 03",
    productionType: "Music Video",
    client: "Artist Name",
    location: "Warehouse, Accra",
    year: "2026",
    summary:
      "A single-location shoot built around specialty lenses, haze, and a bold, saturated lighting design.",
    story:
      "The concept leaned on strong practicals and colored gels rather than location changes, so the equipment list stayed camera- and lighting-heavy — high resolution to hold up to aggressive crops in the edit, and enough fixtures to layer color across the frame.",
    cover: themeImages["music-video"],
    gallery: [
      { src: themeImages["music-video"], alt: "Colored light and haze on set", caption: "Haze and gels" },
      { src: heroProductImages["red-helium"], alt: "RED Helium rigged", caption: "RED Helium" },
      { src: heroProductImages["aputure-600x"], alt: "Aputure 600x", caption: "Aputure 600x for color" },
      { src: heroProductImages["dzofilm-vespid-prime-set-16-125mm"], alt: "DZOFilm Vespid primes" },
      { src: serviceImages["crew-support"], alt: "Crew between takes" },
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Director of Photography", name: "DP Name" },
      { role: "Artist", name: "Artist Name" },
    ],
    equipmentUsed: [
      { productSlug: "red-helium", quantity: 1 },
      { productSlug: "dzofilm-vespid-prime-set-16-125mm", quantity: 1 },
      { productSlug: "aputure-600x", quantity: 3 },
    ],
  },
  {
    slug: "sample-project-04",
    title: "Sample Project 04",
    productionType: "Feature Film",
    client: "Production Co.",
    location: "Multiple locations",
    year: "2026",
    summary:
      "A full crew production supplied with camera, grip and lighting across a multi-week shoot.",
    story:
      "A longer shoot meant equipment needed to hold up over weeks, not days — a large-format body and matched primes for a consistent look across the cut, with support gear built for repeated rigging and de-rigging on a moving unit.",
    cover: themeImages["feature-film"],
    gallery: [
      { src: themeImages["feature-film"], alt: "Feature film set", caption: "Main unit" },
      { src: heroProductImages["arri-alexa-mini"], alt: "ARRI Alexa Mini", caption: "ARRI Alexa Mini" },
      { src: heroProductImages["heavy-duty-tripod"], alt: "Heavy duty tripod" },
      { src: heroProductImages["c-stand-kit"], alt: "C-stands on set" },
      { src: serviceImages["technical-support"], alt: "Technician on set" },
      { src: serviceImages["equipment-rental"], alt: "Camera package ready to go" },
    ],
    credits: [
      { role: "Director", name: "Director Name" },
      { role: "Director of Photography", name: "DP Name" },
      { role: "Key Grip", name: "Grip Name" },
      { role: "Production Company", name: "Production Co." },
    ],
    equipmentUsed: [
      { productSlug: "arri-alexa-mini", quantity: 1 },
      { productSlug: "dzofilm-vespid-prime-set-16-125mm", quantity: 1 },
      { productSlug: "heavy-duty-tripod", quantity: 1 },
    ],
  },
  {
    slug: "sample-project-05",
    title: "Sample Project 05",
    productionType: "Live Production",
    client: "Client Name",
    location: "Event venue",
    year: "2026",
    summary:
      "A multi-camera live event setup with dedicated audio capture and on-camera monitoring throughout.",
    story:
      "Live coverage left no room for a second take, so redundancy mattered: two matched camera bodies, on-camera monitoring for framing checks in real time, and multitrack audio capture running independently of either camera.",
    cover: themeImages["live-production"],
    gallery: [
      { src: themeImages["live-production"], alt: "Live event cameras", caption: "Camera positions" },
      { src: heroProductImages["blackmagic-6k"], alt: "Blackmagic 6K" },
      { src: themeImages.content, alt: "Operator monitoring" },
      { src: serviceImages["custom-packages"], alt: "Kit laid out before the show" },
    ],
    credits: [
      { role: "Producer", name: "Producer Name" },
      { role: "Camera Operators", name: "Operator Names" },
    ],
    equipmentUsed: [
      { productSlug: "blackmagic-6k-pro", quantity: 2 },
      { productSlug: "smallhd-dir-monitor", quantity: 1 },
    ],
  },
];

export function getWorkProject(slug: string): WorkProject | undefined {
  return workProjects.find((p) => p.slug === slug);
}
