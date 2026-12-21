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
 * Real BTS shoots, newest first. Photos and clips live in
 * public/work/<slug>/ (resized for web, metadata/GPS stripped).
 * `equipmentUsed` links to real catalogue slugs so the gear list can be
 * added to a kit, and so product pages can link back ("Shot With This Gear").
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
];

export function getWorkProject(slug: string): WorkProject | undefined {
  return workProjects.find((p) => p.slug === slug);
}
