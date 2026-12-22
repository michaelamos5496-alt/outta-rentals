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
  /** Gear seen in the BTS that links to a catalogue product. Grouped by the
   * product's category on the shoot page. */
  equipmentUsed: WorkEquipmentUsed[];
  /** Gear seen in the BTS with no matching catalogue product (or a model we
   * couldn't confirm). Shown unlinked under "Also on set". */
  alsoOnSet?: { category: string; name: string }[];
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
    slug: "blacko-jolie",
    title: "Jolie",
    productionType: "Music Video",
    client: "Blacko",
    location: "Accra",
    year: "2026",
    summary:
      "Blacko's Jolie: four setups in one shoot, from a poolside house and a styled living room to a prison set and a night yard scene, on the ARRI Alexa Mini.",
    story:
      "Jolie moved through four very different looks: a bright poolside house, a pastel living room shot on a dolly track, a prison cell block, and a night-time yard with the full cast in orange jumpsuits.\n\nThe ARRI Alexa Mini stayed on DZOFilm cine primes throughout, with a Teradek Bolt 500 sending a clean feed to SmallHD monitors so the director could watch every take from video village, even out in the yard at night.",
    cover: "/work/blacko-jolie/bts-9396.jpg",
    heroVideo: { src: "/work/blacko-jolie/clips/night-dolly.mp4", poster: "/work/blacko-jolie/clips/night-dolly.jpg", caption: "Alexa Mini on the dolly in the yard", duration: "0:10", width: 1280, height: 720 },
    gallery: [
      { src: "/work/blacko-jolie/bts-9232.jpg", alt: "Pool and garden at the house location", caption: "The house", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9216.jpg", alt: "Monitor set up by the window", caption: "Monitor by the window", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9226.jpg", alt: "Poolside scene on the camera monitor", caption: "Poolside take", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9263.jpg", alt: "Living room set under the lights", caption: "The living room set", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9269.jpg", alt: "Operator building the ARRI Alexa Mini", caption: "Building the Alexa Mini", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9277.jpg", alt: "Camera on the dolly track", caption: "Dolly track", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9280.jpg", alt: "Operator with the handheld monitor", caption: "Handheld monitor", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9290.jpg", alt: "Operator rolling on the sofa scene", caption: "Rolling on the sofa scene", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9285.jpg", alt: "Monitor showing the sofa scene", caption: "On the monitor", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9297.jpg", alt: "Handheld monitor framing the talent", caption: "Framing the shot", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9316.jpg", alt: "Monitor and talent on the living room set", caption: "Watching the take", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9325.jpg", alt: "Bedroom scene on the monitor", caption: "The bedroom scene", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9337.jpg", alt: "Crew between setups", caption: "Between setups", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9342.jpg", alt: "Operator on the prison cell set", caption: "Into the cells", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9345.jpg", alt: "ARRI Alexa Mini on the dolly with SmallHD monitor", caption: "Alexa Mini on the dolly", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9354.jpg", alt: "Shooting through the cell bars", caption: "Through the bars", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9361.jpg", alt: "Camera lit up on the cell block set", caption: "Lighting the cell block", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9390.jpg", alt: "Prison yard lit up at night", caption: "Night at the yard", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9396.jpg", alt: "Prison yard scene on the monitor", caption: "The yard on the monitor", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9401.jpg", alt: "Camera on the yard with the cast", caption: "Camera on the yard", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9412.jpg", alt: "Dolly track and light at night", caption: "Dolly and light", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9421.jpg", alt: "Operator backlit on the dolly", caption: "Backlit on the dolly", width: 1125, height: 2000 },
      { src: "/work/blacko-jolie/bts-9422.jpg", alt: "Cast and crew on the dolly shot", caption: "The dolly shot", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9425.jpg", alt: "Pulling focus on the DZOFilm 50mm", caption: "Pulling focus on the 50mm", width: 2000, height: 1125 },
      { src: "/work/blacko-jolie/bts-9414.jpg", alt: "Crew at video village", caption: "Video village", width: 2000, height: 1125 },
    ],
    videos: [
      { src: "/work/blacko-jolie/clips/poolside-monitor.mp4", poster: "/work/blacko-jolie/clips/poolside-monitor.jpg", caption: "Poolside on the monitor", duration: "0:11", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/crew-at-the-monitor.mp4", poster: "/work/blacko-jolie/clips/crew-at-the-monitor.jpg", caption: "Lights and video village", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/lighting-the-living-room.mp4", poster: "/work/blacko-jolie/clips/lighting-the-living-room.jpg", caption: "Setting up the living room", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/building-the-alexa.mp4", poster: "/work/blacko-jolie/clips/building-the-alexa.jpg", caption: "Building the Alexa Mini", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/dolly-move.mp4", poster: "/work/blacko-jolie/clips/dolly-move.jpg", caption: "The dolly move", duration: "0:15", width: 720, height: 1280 },
      { src: "/work/blacko-jolie/clips/operator-and-artist.mp4", poster: "/work/blacko-jolie/clips/operator-and-artist.jpg", caption: "Operator and artist", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/monitor-close-up.mp4", poster: "/work/blacko-jolie/clips/monitor-close-up.jpg", caption: "Close-up on the monitor", duration: "0:12", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/operator-in-the-cell.mp4", poster: "/work/blacko-jolie/clips/operator-in-the-cell.jpg", caption: "Operator in the cell", duration: "0:14", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/top-bunk.mp4", poster: "/work/blacko-jolie/clips/top-bunk.jpg", caption: "The top bunk", duration: "0:13", width: 720, height: 1280 },
      { src: "/work/blacko-jolie/clips/cell-block-crew.mp4", poster: "/work/blacko-jolie/clips/cell-block-crew.jpg", caption: "Crew on the cell block", duration: "0:13", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/yard-on-the-monitor.mp4", poster: "/work/blacko-jolie/clips/yard-on-the-monitor.jpg", caption: "The yard on the monitor", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-jolie/clips/night-yard.mp4", poster: "/work/blacko-jolie/clips/night-yard.jpg", caption: "The yard at night", duration: "0:15", width: 1280, height: 720 },
    ],
    credits: [],
    equipmentUsed: [
      { productSlug: "arri-alexa-mini", quantity: 1 },
      { productSlug: "dzofilm-vespid-prime-set-16-125mm", quantity: 1 },
      { productSlug: "tilta-mini-matte-box", quantity: 1 },
      { productSlug: "smallhd-dir-monitor", quantity: 1 },
      { productSlug: "teradek-wireless-video-transmitter", quantity: 1 },
      { productSlug: "aputure-ls-1200x", quantity: 1 },
      { productSlug: "godox-mat-light-2x2", quantity: 1 },
      { productSlug: "godox-mat-light-4x2", quantity: 1 },
      { productSlug: "amaran-f22c", quantity: 1 },
      { productSlug: "dana-dolly-slider", quantity: 1 },
      { productSlug: "c-stand-kit", quantity: 1 },
    ],
    alsoOnSet: [
      { category: "Grip", name: "Fluid head on the dolly" },
      { category: "Lighting", name: "Tall-stand floodlights (night yard)" },
    ],
  },
  {
    slug: "sark",
    title: "SARK",
    productionType: "Music Video",
    client: "SARK",
    location: "Accra",
    year: "2026",
    summary:
      "A two-location music video: a sunset beach party with a full cast, then an intimate interior set, shot on the ARRI Alexa Mini with OUTTA cine primes.",
    story:
      "The day started outdoors with a large cast on a beach party set, rolling through golden hour and into the night under big soft sources. Monitoring stayed on SmallHD throughout, with a handheld monitor so the director could move with the action.\n\nThe second half moved inside to a styled lounge, with the Alexa Mini built around a 35mm cine prime for close, moody coverage of the artist by the window.",
    cover: "/work/sark/bts-9572.jpg",
    heroVideo: { src: "/work/sark/clips/sunset-rig.mp4", poster: "/work/sark/clips/sunset-rig.jpg", caption: "Sunset on the party set", duration: "0:15", width: 1280, height: 720 },
    gallery: [
      { src: "/work/sark/bts-9572.jpg", alt: "Cast gathered on the beach party set", caption: "The party set", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9563.jpg", alt: "Talent on the outdoor set", caption: "On set", width: 1125, height: 2000 },
      { src: "/work/sark/bts-9565.jpg", alt: "Crew going over the plan", caption: "Talking through the day", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9568.jpg", alt: "SmallHD monitor showing the party scene", caption: "The party on the monitor", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9576.jpg", alt: "Handheld monitor during a take", caption: "Handheld monitoring", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9579.jpg", alt: "Camera set up at golden hour", caption: "Golden hour setup", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9581.jpg", alt: "Monitor showing the take at dusk", caption: "Rolling into dusk", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9616.jpg", alt: "Talent and crew on the interior set", caption: "The lounge set", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9622.jpg", alt: "Interior set with cast in place", caption: "Cast in place", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9619.jpg", alt: "Monitor showing the interior take", caption: "On the monitor", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9623.jpg", alt: "Camera team at the tripod", caption: "Camera team", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9628.jpg", alt: "Crew checking the monitor from above", caption: "Checking the frame", width: 1125, height: 2000 },
      { src: "/work/sark/bts-9629.jpg", alt: "35mm cine prime framing the artist", caption: "The 35mm in frame", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9632.jpg", alt: "OUTTA camera rig framing the artist", caption: "OUTTA rig on set", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9633.jpg", alt: "Camera on the artist by the window", caption: "Window light", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9634.jpg", alt: "Smoke in the frame", caption: "Smoke break", width: 2000, height: 1125 },
      { src: "/work/sark/bts-9639.jpg", alt: "35mm cine prime on the camera rig", caption: "35mm cine prime", width: 1125, height: 2000 },
      { src: "/work/sark/bts-9645.jpg", alt: "Artists posing on set", caption: "Between takes", width: 1125, height: 2000 },
      { src: "/work/sark/bts-9647.jpg", alt: "Artist and talent on set", caption: "Cast on set", width: 1125, height: 2000 },
      { src: "/work/sark/bts-9648.jpg", alt: "Crew with the artist after the shoot", caption: "That's a wrap", width: 2000, height: 1125 },
    ],
    videos: [
      { src: "/work/sark/clips/party-set.mp4", poster: "/work/sark/clips/party-set.jpg", caption: "The party set", duration: "0:06", width: 1280, height: 720 },
      { src: "/work/sark/clips/rolling-on-the-party.mp4", poster: "/work/sark/clips/rolling-on-the-party.jpg", caption: "Rolling on the party", duration: "0:11", width: 1280, height: 720 },
      { src: "/work/sark/clips/camera-on-the-crowd.mp4", poster: "/work/sark/clips/camera-on-the-crowd.jpg", caption: "Camera on the crowd", duration: "0:05", width: 1280, height: 720 },
      { src: "/work/sark/clips/operator-in-the-crowd.mp4", poster: "/work/sark/clips/operator-in-the-crowd.jpg", caption: "Operator in the crowd", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/sark/clips/handheld-monitor.mp4", poster: "/work/sark/clips/handheld-monitor.jpg", caption: "Handheld monitor", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/sark/clips/take-on-the-monitor.mp4", poster: "/work/sark/clips/take-on-the-monitor.jpg", caption: "The take on the monitor", duration: "0:10", width: 1280, height: 720 },
      { src: "/work/sark/clips/night-set.mp4", poster: "/work/sark/clips/night-set.jpg", caption: "Night set", duration: "0:09", width: 1280, height: 720 },
      { src: "/work/sark/clips/talent-portrait.mp4", poster: "/work/sark/clips/talent-portrait.jpg", caption: "Talent in wardrobe", duration: "0:07", width: 720, height: 1280 },
      { src: "/work/sark/clips/lounge-set.mp4", poster: "/work/sark/clips/lounge-set.jpg", caption: "The lounge set", duration: "0:10", width: 1280, height: 720 },
      { src: "/work/sark/clips/interior-wide.mp4", poster: "/work/sark/clips/interior-wide.jpg", caption: "Interior wide", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/sark/clips/smoke-shot.mp4", poster: "/work/sark/clips/smoke-shot.jpg", caption: "Smoke shot", duration: "0:10", width: 1280, height: 720 },
    ],
    credits: [],
    equipmentUsed: [
      { productSlug: "arri-alexa-mini", quantity: 1 },
      { productSlug: "dzofilm-vespid-prime-set-16-125mm", quantity: 1 },
      { productSlug: "tilta-mini-matte-box", quantity: 1 },
      { productSlug: "smallhd-dir-monitor", quantity: 1 },
      { productSlug: "teradek-wireless-video-transmitter", quantity: 1 },
      { productSlug: "godox-knowled-mat-light-4x4", quantity: 1 },
    ],
    alsoOnSet: [
      { category: "Grip", name: "Video tripod with fluid head" },
      { category: "Lighting", name: "LED light panel (night set)" },
      { category: "Lighting", name: "LED tube light" },
      { category: "Lighting Modifiers", name: "Large frame cloth (night set)" },
      { category: "Lighting Modifiers", name: "Negative fill" },
    ],
  },
  {
    slug: "blacko-zama",
    title: "Zama",
    productionType: "Commercial",
    client: "Blacko",
    location: "Accra",
    year: "2026",
    summary:
      "A commercial for Blacko's Zama concert, shot Steadicam-first in a grand mansion on the ARRI Alexa Mini and a DZOFilm Pictor zoom.",
    story:
      "To promote the Zama concert, the production took over a mansion for the day, with long Steadicam moves through hallways, doorways and a sunlit study. The ARRI Alexa Mini was built light for the Steadicam with a DZOFilm Pictor 12–25mm zoom and a Tilta matte box, so the operator could reframe without stopping for lens changes.\n\nA SmallHD monitor kept the director and crew on the frame for every take, from the corridor walk-throughs to the close work at the desk.",
    cover: "/work/blacko-zama/bts-9772.jpg",
    heroVideo: { src: "/work/blacko-zama/clips/steadicam-walkthrough.mp4", poster: "/work/blacko-zama/clips/steadicam-walkthrough.jpg", caption: "Steadicam walk-through", duration: "0:15", width: 1280, height: 720 },
    gallery: [
      { src: "/work/blacko-zama/bts-9796.jpg", alt: "The mansion location from the street", caption: "The location", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9799.jpg", alt: "Front of the mansion", caption: "Arriving on set", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9740.jpg", alt: "Camera package open in its cases", caption: "Fresh out of the cases", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9736.jpg", alt: "Crew building the ARRI Alexa Mini rig", caption: "Building the Alexa Mini", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9738.jpg", alt: "ARRI Alexa Mini balanced on a Steadicam arm", caption: "Balancing the Steadicam", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9744.jpg", alt: "Alexa Mini Steadicam build with SmallHD monitor", caption: "Alexa Mini, Pictor 12–25mm and SmallHD", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9746.jpg", alt: "Hallway of the mansion location", caption: "The hallway", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9801.jpg", alt: "Crew setting lights in the study", caption: "Lighting the study", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9743.jpg", alt: "Crew gathered around the camera", caption: "Lining up the next setup", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9835.jpg", alt: "Steadicam operator balancing the rig", caption: "Balancing the rig", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9749.jpg", alt: "Steadicam operator suited up in the vest", caption: "Suited up", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9750.jpg", alt: "Steadicam operator rehearsing in the study", caption: "Rehearsing the move", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9752.jpg", alt: "Steadicam operator with the full rig", caption: "Steadicam on the move", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9831.jpg", alt: "Steadicam operator in the red room", caption: "The red room", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9769.jpg", alt: "Operator following talent down the corridor", caption: "Following the talent", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9760.jpg", alt: "Operator framed through a doorway", caption: "Through the doorway", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9767.jpg", alt: "Operator at the door with crew outside", caption: "Between setups", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9816.jpg", alt: "Boom and Steadicam working together", caption: "Boom and Steadicam", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9820.jpg", alt: "Steadicam rig framing the desk", caption: "Framing the desk", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9822.jpg", alt: "Wide of the Steadicam on the desk scene", caption: "Desk scene, wide", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9806.jpg", alt: "Camera on the talent at the desk", caption: "On the talent", width: 1125, height: 2000 },
      { src: "/work/blacko-zama/bts-9812.jpg", alt: "Focus puller beside the camera", caption: "Pulling focus", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9772.jpg", alt: "Operator filming talent at the desk", caption: "Rolling on the desk scene", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9775.jpg", alt: "Crew talking through the scene with talent", caption: "Talking through the scene", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9765.jpg", alt: "SmallHD monitor showing the frame", caption: "Checking the frame", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9787.jpg", alt: "Handheld monitor in the corridor", caption: "Monitor in the corridor", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9780.jpg", alt: "Close-up on the monitor during a take", caption: "On the monitor", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9833.jpg", alt: "Crew backlit against the diffusion", caption: "Backlit", width: 2000, height: 1125 },
      { src: "/work/blacko-zama/bts-9783.jpg", alt: "Crew calling the next shot", caption: "Calling the shot", width: 2000, height: 1125 },
    ],
    videos: [
      { src: "/work/blacko-zama/clips/the-mansion.mp4", poster: "/work/blacko-zama/clips/the-mansion.jpg", caption: "The mansion", duration: "0:06", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/lighting-the-study.mp4", poster: "/work/blacko-zama/clips/lighting-the-study.jpg", caption: "Lighting the study", duration: "0:14", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/rig-build.mp4", poster: "/work/blacko-zama/clips/rig-build.jpg", caption: "Building the Alexa Mini", duration: "0:05", width: 720, height: 1280 },
      { src: "/work/blacko-zama/clips/steadicam-rehearsal.mp4", poster: "/work/blacko-zama/clips/steadicam-rehearsal.jpg", caption: "Steadicam rehearsal in the study", duration: "0:13", width: 720, height: 1280 },
      { src: "/work/blacko-zama/clips/desk-scene.mp4", poster: "/work/blacko-zama/clips/desk-scene.jpg", caption: "Steadicam into the study", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/operator-and-cast.mp4", poster: "/work/blacko-zama/clips/operator-and-cast.jpg", caption: "Operator and cast lining up", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/corridor-crew.mp4", poster: "/work/blacko-zama/clips/corridor-crew.jpg", caption: "Crew in the corridor", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/crew-at-desk.mp4", poster: "/work/blacko-zama/clips/crew-at-desk.jpg", caption: "Blocking the desk scene", duration: "0:11", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/haze-in-the-study.mp4", poster: "/work/blacko-zama/clips/haze-in-the-study.jpg", caption: "Haze in the study", duration: "0:12", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/monitor-and-operator.mp4", poster: "/work/blacko-zama/clips/monitor-and-operator.jpg", caption: "On the SmallHD", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/monitor-gold.mp4", poster: "/work/blacko-zama/clips/monitor-gold.jpg", caption: "The gold on the monitor", duration: "0:06", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/boom-and-steadicam.mp4", poster: "/work/blacko-zama/clips/boom-and-steadicam.jpg", caption: "Boom and Steadicam", duration: "0:15", width: 1280, height: 720 },
      { src: "/work/blacko-zama/clips/red-room-steadicam.mp4", poster: "/work/blacko-zama/clips/red-room-steadicam.jpg", caption: "Steadicam in the red room", duration: "0:12", width: 720, height: 1280 },
      { src: "/work/blacko-zama/clips/red-room-monitor.mp4", poster: "/work/blacko-zama/clips/red-room-monitor.jpg", caption: "Red room on the monitor", duration: "0:15", width: 1280, height: 720 },
    ],
    credits: [],
    equipmentUsed: [
      { productSlug: "arri-alexa-mini", quantity: 1 },
      { productSlug: "dzofilm-pictor-zoom-12-25mm-t2-8", quantity: 1 },
      { productSlug: "tilta-mini-matte-box", quantity: 1 },
      { productSlug: "smallhd-dir-monitor", quantity: 1 },
      { productSlug: "c-stand-kit", quantity: 1 },
      { productSlug: "flags-set", quantity: 1 },
      { productSlug: "haze-machine", quantity: 1 },
      { productSlug: "boom-mic", quantity: 1 },
    ],
    alsoOnSet: [
      { category: "Grip", name: "Steadicam rig" },
      { category: "Lighting", name: "LED spot with parabolic softbox" },
      { category: "Lighting", name: "LED tube light" },
      { category: "Lighting Modifiers", name: "Large diffusion frame" },
      { category: "Camera Accessories", name: "Wireless video transmitter" },
    ],
  },
];

export function getWorkProject(slug: string): WorkProject | undefined {
  return workProjects.find((p) => p.slug === slug);
}
