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
  /** Real pixel size, so the gallery keeps the photo's own shape. */
  width?: number;
  height?: number;
}

export interface WorkVideo {
  src: string;
  poster: string;
  caption: string;
  /** Display length, e.g. "0:15". */
  duration: string;
  width: number;
  height: number;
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
  /** Muted looping clip shown in place of the cover photo. */
  heroVideo?: WorkVideo;
  gallery: WorkImage[];
  videos?: WorkVideo[];
  credits: WorkCredit[];
  equipmentUsed: WorkEquipmentUsed[];
  quote?: { text: string; author: string };
}

/**
 * BTS entries. "blacko-zama" is real (photos in public/work/blacko-zama,
 * from the shoot's Drive folder). Every "Sample Project" entry is a
 * placeholder: sample names and credits, with existing site photography
 * standing in for real BTS.
 * `equipmentUsed` links to real catalogue slugs so the gear list can be
 * added to a kit, not just displayed as text.
 */
export const workProjects: WorkProject[] = [
  {
    slug: "blacko-zama",
    title: "Blacko Zama",
    productionType: "Music Video",
    client: "Blacko Zama",
    location: "Accra",
    year: "2026",
    summary:
      "A Steadicam-led shoot in a grand mansion location, built around the ARRI Alexa Mini and a DZOFilm Pictor zoom.",
    story:
      "The production took over a mansion for the day, with long Steadicam moves through hallways, doorways and a sunlit study. The ARRI Alexa Mini was built light for the Steadicam with a DZOFilm Pictor 12–25mm zoom and a Tilta matte box, so the operator could reframe without stopping for lens changes.\n\nA SmallHD monitor kept the director and crew on the frame for every take, from the corridor walk-throughs to the close work at the desk.",
    cover: "/work/blacko-zama/bts-9772.jpg",
    heroVideo: { src: "/work/blacko-zama/clips/steadicam-walkthrough.mp4", poster: "/work/blacko-zama/clips/steadicam-walkthrough.jpg", caption: "Steadicam walk-through", duration: "0:15", width: 1280, height: 720 },
    gallery: [
      { src: "/work/blacko-zama/bts-9740.jpg", alt: "Camera package open in its cases", caption: "Fresh out of the cases", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9736.jpg", alt: "Crew building the ARRI Alexa Mini rig", caption: "Building the Alexa Mini", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9738.jpg", alt: "ARRI Alexa Mini balanced on a Steadicam arm", caption: "Balancing the Steadicam", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9744.jpg", alt: "Alexa Mini Steadicam build with SmallHD monitor", caption: "Alexa Mini, Pictor 12–25mm and SmallHD", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9746.jpg", alt: "Hallway of the mansion location", caption: "The location", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9743.jpg", alt: "Crew gathered around the camera", caption: "Lining up the next setup", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9749.jpg", alt: "Steadicam operator suited up in the vest", caption: "Suited up", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9750.jpg", alt: "Steadicam operator rehearsing in the study", caption: "Rehearsing the move", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9752.jpg", alt: "Steadicam operator with the full rig", caption: "Steadicam on the move", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9769.jpg", alt: "Operator following talent down the corridor", caption: "Following the talent", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9760.jpg", alt: "Operator framed through a doorway", caption: "Through the doorway", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9767.jpg", alt: "Operator at the door with crew outside", caption: "Between setups", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9772.jpg", alt: "Operator filming talent at the desk", caption: "Rolling on the desk scene", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9775.jpg", alt: "Crew talking through the scene with talent", caption: "Talking through the scene", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9765.jpg", alt: "SmallHD monitor showing the frame", caption: "Checking the frame", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9780.jpg", alt: "Close-up on the monitor during a take", caption: "On the monitor", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9783.jpg", alt: "Crew calling the next shot", caption: "Calling the shot", width: 2000, height: 1125 },
    ],
    videos: [
      { src: "/work/blacko-zama/clips/rig-build.mp4", poster: "/work/blacko-zama/clips/rig-build.jpg", caption: "Building the Alexa Mini", duration: "0:05", width: 720, height: 1280 },
      { src: "/work/blacko-zama/clips/steadicam-rehearsal.mp4", poster: "/work/blacko-zama/clips/steadicam-rehearsal.jpg", caption: "Steadicam rehearsal in the study", duration: "0:13", width: 720, height: 1280 },
      { src: "/work/blacko-zama/clips/desk-scene.mp4", poster: "/work/blacko-zama/clips/desk-scene.jpg", caption: "Steadicam into the study", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/operator-and-cast.mp4", poster: "/work/blacko-zama/clips/operator-and-cast.jpg", caption: "Operator and cast lining up", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/corridor-crew.mp4", poster: "/work/blacko-zama/clips/corridor-crew.jpg", caption: "Crew in the corridor", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/operator-close-up.mp4", poster: "/work/blacko-zama/clips/operator-close-up.jpg", caption: "Operator on the rig", duration: "0:15", width: 720, height: 1280 },
      { src: "/work/blacko-zama/clips/crew-at-desk.mp4", poster: "/work/blacko-zama/clips/crew-at-desk.jpg", caption: "Blocking the desk scene", duration: "0:11", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/haze-in-the-study.mp4", poster: "/work/blacko-zama/clips/haze-in-the-study.jpg", caption: "Haze in the study", duration: "0:12", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/monitor-and-operator.mp4", poster: "/work/blacko-zama/clips/monitor-and-operator.jpg", caption: "On the SmallHD", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/monitor-gold.mp4", poster: "/work/blacko-zama/clips/monitor-gold.jpg", caption: "The gold on the monitor", duration: "0:06", width: 1280, height: 720 },
    ],
    credits: [],
    equipmentUsed: [
      { productSlug: "arri-alexa-mini", quantity: 1 },
      { productSlug: "dzofilm-pictor-zoom-12-25mm-t2-8", quantity: 1 },
      { productSlug: "smallhd-dir-monitor", quantity: 1 },
    ],
  },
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
