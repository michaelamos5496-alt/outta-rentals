import { getLiveFields } from "@/lib/catalogue/live";
/**
 * Editorial stock photography (Pexels, free-to-use license) for brand/theme
 * imagery — homepage sections, work showcase, services, and packages.
 * Per-product photos live in `productImages` below; a product with no real
 * photo gets MediaPlaceholder's logo fallback, not a generic stock photo.
 */

function pexelsUrl(id: number, width = 1200): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

/** Stock headshots for the testimonials hover-carousel — paired by index with `testimonials` in placeholder-data.ts. */
export const testimonialImages: string[] = [
  pexelsUrl(27086922, 700),
  pexelsUrl(37148308, 700),
  pexelsUrl(34381971, 700),
  pexelsUrl(12396627, 700),
];

/** Shared by the homepage "Build Your Kit" presets and the /packages grid — same 8 themes. */
export const themeImages: Record<string, string> = {
  commercial: pexelsUrl(1114126),
  documentary: pexelsUrl(18886385),
  "music-video": pexelsUrl(4889279),
  wedding: pexelsUrl(17057198),
  "feature-film": pexelsUrl(8088372),
  "short-film": pexelsUrl(8088372), // shares the feature-film photo — closest existing theme shot

  interview: pexelsUrl(4662717),
  content: pexelsUrl(9040539),
  "live-production": pexelsUrl(7709688),
};

export const serviceImages: Record<string, string> = {
  "equipment-rental": pexelsUrl(34929059),
  "production-support": pexelsUrl(3651904),
  "delivery-collection": pexelsUrl(21838827),
  "prep-testing": pexelsUrl(20762578),
  "technical-support": pexelsUrl(11267080),
  "crew-support": pexelsUrl(13812362),
  "custom-packages": pexelsUrl(1114126),
};

export const finalCtaImage = pexelsUrl(30697927, 1920);

/**
 * Dedicated hero-banner photography, keyed by product slug — a different,
 * more dramatic shot than the product's regular listing/PDP photo (see
 * `productImages`), for products we've shot one for. Falls back to the
 * regular product photo via `getProductImage` for everything else.
 */
export const heroProductImages: Record<string, string> = {
  "sony-fx3": "/equipment/sony-fx3-rig.jpg",
  "sony-fx6": "/equipment/sony-fx6-rig.jpg",
  "aputure-600d": "/equipment/aputure-600d-rig.jpg",
  "blackmagic-6k-pro": "/equipment/blackmagic-6k-pro-rig.jpg",
  "sigma-18-35mm": "/equipment/sigma-18-35mm-rig.jpg",
  "heavy-duty-tripod": "/equipment/heavy-duty-tripod-rig.webp",
  "aputure-600x": "/equipment/aputure-600x-rig.jpg",
  "amaran-200x-s": "/equipment/amaran-200x-s-rig.jpg",
  "c-stand-kit": "/equipment/c-stand-kit-rig.jpg",
  "red-helium": "/equipment/red-helium-rig.jpg",
  "arri-alexa-mini": "/equipment/arri-alexa-mini-rig.jpg",
  "blackmagic-6k": "/equipment/blackmagic-6k-rig.jpg",
  "blackmagic-pyxis-6k": "/equipment/blackmagic-pyxis-6k-forest-rig.jpg",
  "dzofilm-pictor-zoom-12-25mm-t2-8": "/equipment/dzofilm-pictor-zoom-12-25mm-t2-8-rig.jpg",
  "dzofilm-vespid-prime-set-16-125mm": "/equipment/dzofilm-vespid-prime-set-16-125mm-rig.jpg",
  "laowa-12mm-ef": "/equipment/laowa-12mm-ef-rig.jpg",
  "dzofilm-pictor-zoom-50-125mm-t2-8": "/equipment/dzofilm-pictor-zoom-50-125mm-t2-8-rig.jpg",
  "dzofilm-pictor-zoom-20-55mm-t2-8": "/equipment/dzofilm-pictor-zoom-20-55mm-t2-8-rig.jpg",
};

/**
 * Christmas-set versions of hero shots, swapped in 1 Dec – 6 Jan (same
 * window as the festive logo/favicon). Falls back to `heroProductImages`.
 */
export const christmasHeroProductImages: Record<string, string> = {
  "sony-fx3": "/equipment/sony-fx3-rig-christmas.jpg",
  "sony-fx6": "/equipment/sony-fx6-rig-christmas.jpg",
  "aputure-600d": "/equipment/aputure-600d-rig-christmas.jpg",
  "blackmagic-6k-pro": "/equipment/blackmagic-6k-pro-rig-christmas.jpg",
  "sigma-18-35mm": "/equipment/sigma-18-35mm-rig-christmas.jpg",
  "heavy-duty-tripod": "/equipment/heavy-duty-tripod-rig-christmas.jpg",
  "aputure-600x": "/equipment/aputure-600x-rig-christmas.jpg",
  "amaran-200x-s": "/equipment/amaran-200x-s-rig-christmas.jpg",
  "c-stand-kit": "/equipment/c-stand-kit-rig-christmas.jpg",
  "red-helium": "/equipment/red-helium-rig-christmas.jpg",
  "arri-alexa-mini": "/equipment/arri-alexa-mini-rig-christmas.jpg",
  "blackmagic-6k": "/equipment/blackmagic-6k-rig-christmas.jpg",
  "blackmagic-pyxis-6k": "/equipment/blackmagic-pyxis-6k-forest-rig-christmas.jpg",
  "dzofilm-pictor-zoom-12-25mm-t2-8": "/equipment/dzofilm-pictor-zoom-12-25mm-t2-8-rig-christmas.jpg",
  "dzofilm-vespid-prime-set-16-125mm": "/equipment/dzofilm-vespid-prime-set-16-125mm-rig-christmas.jpg",
  "laowa-12mm-ef": "/equipment/laowa-12mm-ef-rig-christmas.jpg",
  "dzofilm-pictor-zoom-50-125mm-t2-8": "/equipment/dzofilm-pictor-zoom-50-125mm-t2-8-rig-christmas.jpg",
  "dzofilm-pictor-zoom-20-55mm-t2-8": "/equipment/dzofilm-pictor-zoom-20-55mm-t2-8-rig-christmas.jpg",
};

/**
 * Best-effort per-product photos for OUTTA's real inventory, keyed by
 * catalogue slug. Free stock libraries don't carry verified, model-specific
 * photography for pro cinema gear, so several visually-similar products
 * (e.g. every Amaran fixture) intentionally share one photo rather than
 * being paired with an unrelated stock shot for the sake of uniqueness —
 * these are the closest visually-plausible match, not confirmed exact-unit
 * photos. Products without an entry here get MediaPlaceholder's logo
 * fallback instead of a photo.
 */
export const productImages: Record<string, string> = {
  "arri-alexa-mini": "/equipment/arri-alexa-mini.webp",
  "arri-alexa-mini-lf": "/equipment/arri-alexa-mini-lf.webp",
  "red-helium": "/equipment/red-helium.jpg",
  "blackmagic-6k-pro": "/equipment/blackmagic-6k-pro-cinestyle.png",
  "blackmagic-6k": "/equipment/blackmagic-6k.jpg",
  "blackmagic-pyxis-6k": "/equipment/blackmagic-pyxis-6k-cinestyle.png",
  "blackmagic-pyxis-6k-body-only": "/equipment/blackmagic-pyxis-6k-2.jpg",
  "dzofilm-arles-prime-set-25-35-50-75-100mm": "/equipment/dzofilm-arles-prime-set-25-35-50-75-100mm.jpg",
  "dzofilm-arles-prime-single": "/equipment/dzofilm-arles-prime-single.jpg",
  "dzofilm-vespid-prime-set-16-125mm": "/equipment/dzofilm-vespid-prime-set-16-125mm.jpg",
  "dzofilm-pictor-zoom-12-25mm-t2-8": "/equipment/dzofilm-pictor-zoom-12-25mm-t2-8-main.jpg",
  "dzofilm-pictor-zoom-20-55mm-t2-8": "/equipment/dzofilm-pictor-zoom-20-55mm-t2-8-2.jpg",
  "dzofilm-pictor-zoom-50-125mm-t2-8": "/equipment/dzofilm-pictor-zoom-50-125mm-t2-8-main.jpg",
  "arri-distagon-12mm": "/equipment/arri-distagon-12mm-main.jpg",
  "laowa-12mm-ef": "/equipment/laowa-12mm-ef.jpg",
  "sigma-18-35mm": "/equipment/sigma-18-35mm-main.jpg",
  "canon-24-105mm": "/equipment/canon-24-105mm.png",
  "canon-70-200mm": "/equipment/canon-70-200mm.webp",
  "heavy-duty-tripod": "/equipment/heavy-duty-tripod.webp",
  "wireless-focus-system": "/equipment/wireless-focus-system.jpg",
  "lidar-focus-pro": "/equipment/lidar-focus-pro.webp",
  "teradek-wireless-video-transmitter": "/equipment/teradek-wireless-video-transmitter.jpg",
  "pyro-7-s-transmitter": "/equipment/pyro-7-s-transmitter.jpg",
  "hollyland-mars-400-transmitter": "/equipment/hollyland-mars-400-transmitter.jpeg",
  "smallhd-dir-monitor": "/equipment/smallhd-dir-monitor.png",
  "atomos-sumo-19-monitor": "/equipment/atomos-sumo-19-monitor.webp",
  "freefly-movi-pro": "/equipment/freefly-movi-pro.jpg",
  "mini-jib-12ft": "/equipment/mini-jib-12ft.jpg",
  "retractable-jib": "/equipment/retractable-jib.jpg",
  "camera-cart": "/equipment/camera-cart.jpg",
  "tiffen-nd-filter-single": "/equipment/tiffen-black-satin-1.png",
  "tiffen-black-pro-mist": "/equipment/tiffen-black-satin-2.jpg",
  "tiffen-hollywood-black-magic": "/equipment/tiffen-black-satin-1.png",
  "tiffen-black-satin": "/equipment/tiffen-black-satin-1.png",
  "circular-polarizer": "/equipment/circular-polarizer.jpg",
  "rota-polarizer": "/equipment/rota-polarizer.webp",
  "wooden-camera-universal-matte-box": "/equipment/wooden-camera-universal-matte-box.webp",
  "tilta-mirage-matte-box-w-vnd": "/equipment/tilta-mirage-matte-box-w-vnd.webp",
  "tilta-3-way-matte-box": "/equipment/tilta-3-way-matte-box.webp",
  "tilta-mini-matte-box": "/equipment/tilta-mini-matte-box.webp",
  "arri-4k-hmi-m40": "/equipment/arri-4k-hmi-m40-main.jpg",
  "nanlux-evoke-2400b": "/equipment/nanlux-evoke-2400b-main.webp",
  "aputure-ls-1200x": "/equipment/aputure-ls-1200x.jpg",
  "aputure-ls-1000c": "/equipment/aputure-ls-1000c.jpg",
  "aputure-ls-1200d": "/equipment/aputure-ls-1200d.jpg",
  "aputure-ls-600c": "/equipment/aputure-ls-600c.jpg",
  "aputure-ls-300d-ii": "/equipment/aputure-ls-300d-ii.jpg",
  "aputure-ls-120d-ii": "/equipment/aputure-ls-120d-ii.jpg",
  "aputure-nova-p300c": "/equipment/aputure-nova-p300c.avif",
  "aputure-mc-ls-mini": "/equipment/aputure-mc-ls-mini-main.webp",
  "amaran-f22c": "/equipment/amaran-f22c.webp",
  "amaran-300c": "/equipment/amaran-300c.jpg",
  "amaran-150c": "/equipment/amaran-150c.webp",
  "godox-knowled-mat-light-4x4": "/equipment/godox-knowled-mat-light-4x4.webp",
  "godox-mat-light-4x2": "/equipment/godox-mat-light-4x2.webp",
  "godox-mat-light-2x2": "/equipment/godox-mat-light-2x2.jpg",
  "godox-airtube-light": "/equipment/godox-airtube-light.jpg",
  "boom-mic": "/equipment/boom-mic-1.jpg",
  "dji-mic": "/equipment/dji-mic.jpg",
  "zoom-recorder": "/equipment/zoom-recorder.jpg",
  "6x6ft-diffusion": "/equipment/6x6ft-diffusion.jpg",
  "8x8ft-diffusion": "/equipment/8x8ft-diffusion.jpg",
  "reflector": "/equipment/reflector.jpg",
  "wireless-directors-monitor": "/equipment/wireless-directors-monitor-single.webp",
  "wireless-directors-monitor-double": "/equipment/wireless-directors-monitor-double.jpg",
  "cage-directors-monitor-hollyland": "/equipment/cage-directors-monitor-hollyland.jpg",
  "extension-cable": "/equipment/extension-cable.jpg",
  "sennheiser-lapel-mic": "/equipment/sennheiser-lapel-mic-1.webp",
  "moma-solidcom-se-5s": "/equipment/moma-solidcom-se-5s.webp",
  "hollyland-solidcom-se-pro-9s": "/equipment/hollyland-solidcom-se-pro-9s.jpg",
  "infinibar-full-set": "/equipment/infinibar-full-set.webp",
  "nanlite-fc-720b": "/equipment/nanlite-fc-720b.jpeg",
  "nanlite-pavotube-4ft": "/equipment/nanlite-pavotube-4ft.jpg",
  "godox-tl120": "/equipment/godox-tl120.jpg",
  "nanlite-pavotube-1ft": "/equipment/nanlite-pavotube-1ft-2.webp",
  "nanlite-f60": "/equipment/nanlite-f60.jpg",
  "12x12ft-butterfly": "/equipment/12x12ft-butterfly.jpg",
  "12x12ft-checkerboard": "/equipment/12x12ft-checkerboard.jpg",
  "12x12ft-ultrabounce": "/equipment/12x12ft-ultrabounce.jpg",
  "c-stand-kit": "/equipment/c-stand-kit.png",
  "8x8ft-checkerboard": "/equipment/12x12ft-checkerboard.jpg",
  "8x8ft-butterfly": "/equipment/12x12ft-butterfly.jpg",
  "8x8ft-ultrabounce": "/equipment/12x12ft-ultrabounce.jpg",
  "8x8ft-black-out": "/equipment/8x8ft-black-out.jpg",
  "6x6ft-ultrabounce": "/equipment/12x12ft-ultrabounce.jpg",
  "6x6ft-checkerboard": "/equipment/12x12ft-checkerboard.jpg",
  "4x4ft-checkerboard": "/equipment/12x12ft-checkerboard.jpg",
  "flags-set": "/equipment/flags-set.jpg",
  "floppy": "/equipment/floppy.png",
  "american-stand": "/equipment/american-stand.png",
  "haze-machine": "/equipment/haze-machine.avif",
  "smoke-machine": "/equipment/smoke-machine.jpg",
  "sony-fx3": "/equipment/sony-fx3-cinestyle.jpg",
  "sony-fx3-body-only": "/equipment/sony-fx3-body-only.webp",
  "sony-fx5": "/equipment/sony-fx5.webp",
  "sony-fx6": "/equipment/sony-fx6.jpg",
  "sachtler-video-25-plus-tripod": "/equipment/sachtler-video-25-plus-tripod.webp",
  "manfrotto-116-mrk3": "/equipment/manfrotto-116-mrk3.webp",
  "manfrotto-546gb": "/equipment/manfrotto-546gb.jpg",
  "smallrig-tripod": "/equipment/smallrig-tripod.jpg",
  "hi-hat": "/equipment/hi-hat.webp",
  "cine-saddle": "/equipment/cine-saddle.webp",
  "dji-ronin-2": "/equipment/dji-ronin-2.png",
  "dji-rs3-pro-with-ring": "/equipment/dji-rs3-pro-combo-with-ring.jpg",
  "dji-rs3-pro-gimbal": "/equipment/dji-rs3-pro-gimbal-1.jpeg",
  "dji-rs3-pro-ring-grip": "/equipment/dji-rs3-pro-ring-grip-1.jpeg",
  "dana-dolly-slider": "/equipment/dana-dolly-slider.jpg",
  "ez-fx-slider": "/equipment/ez-fx-slider.jpg",
  "tiffen-glimmerglass": "/equipment/tiffen-black-satin-2.jpg",
  "4x4ft-egg-crate": "/equipment/4x4ft-egg-crate.jpg",
  "6x6ft-egg-crate": "/equipment/6x6ft-egg-crate.jpg",
  "8x8ft-egg-crate": "/equipment/8x8ft-egg-crate.jpg",
  "red-komodo": "/equipment/red-komodo.jpg",
  "aputure-600d": "/equipment/aputure-600d.webp",
  "aputure-600x": "/equipment/aputure-600x-main.webp",
  "amaran-200x-s": "/equipment/amaran-200x-s-main.webp",
};

/**
 * Extra photos shown after the main one on the product page, keyed by slug.
 * Products listed here get a real multi-image gallery (clickable thumbnails).
 */
export const extraProductImages: Record<string, string[]> = {
  "arri-alexa-mini": ["/equipment/arri-alexa-mini-shared-2.jpg", "/equipment/arri-alexa-mini-shared-3.jpg"],
  "arri-alexa-mini-lf": ["/equipment/arri-alexa-mini-lf-2.jpg", "/equipment/arri-alexa-mini-lf-3.jpg", "/equipment/arri-alexa-mini-lf-4.jpg", "/equipment/arri-alexa-mini-lf-5.jpg", "/equipment/arri-alexa-mini-lf-6.jpg"],
  "red-helium": ["/equipment/red-helium-2.webp", "/equipment/red-helium-3.jpg", "/equipment/red-helium-4.webp"],
  "red-komodo": ["/equipment/red-komodo-2.jpg", "/equipment/red-komodo-3.png", "/equipment/red-komodo-4.webp", "/equipment/red-komodo-5.webp", "/equipment/red-komodo-6.jpg"],
  "blackmagic-6k-pro": ["/equipment/blackmagic-6k-pro-cinestyle-2.png"],
  "blackmagic-6k": ["/equipment/blackmagic-6k-2.jpg", "/equipment/blackmagic-6k-3.webp", "/equipment/blackmagic-6k-4.jpg"],
  "blackmagic-pyxis-6k-body-only": ["/equipment/blackmagic-pyxis-6k-body-only-2.jpg"],
  "sony-fx3": ["/equipment/sony-fx3-cinestyle-2.jpeg"],
  "sony-fx3-body-only": ["/equipment/sony-fx3-body-only-2.jpeg"],
  "sony-fx5": ["/equipment/sony-fx5-2.jpg", "/equipment/sony-fx5-3.webp"],
  "sony-fx6": ["/equipment/sony-fx6-2.jpg", "/equipment/sony-fx6-3.jpg", "/equipment/sony-fx6-4.jpg"],
  "dzofilm-arles-prime-set-25-35-50-75-100mm": ["/equipment/dzofilm-arles-prime-set-25-35-50-75-100mm-2.jpg", "/equipment/dzofilm-arles-prime-set-25-35-50-75-100mm-3.jpg", "/equipment/dzofilm-arles-prime-set-25-35-50-75-100mm-4.jpg"],
  "dzofilm-pictor-zoom-20-55mm-t2-8": ["/equipment/dzofilm-pictor-zoom-20-55mm-t2-8-3.jpg", "/equipment/dzofilm-pictor-zoom-20-55mm-t2-8-4.jpg"],
  "dzofilm-pictor-zoom-12-25mm-t2-8": ["/equipment/dzofilm-pictor-zoom-12-25mm-t2-8-2.jpg", "/equipment/dzofilm-pictor-zoom-12-25mm-t2-8-3.jpg", "/equipment/dzofilm-pictor-zoom-12-25mm-t2-8-4.jpg"],
  "dzofilm-arles-prime-single": ["/equipment/dzofilm-arles-prime-single-2.webp", "/equipment/dzofilm-arles-prime-single-3.webp", "/equipment/dzofilm-arles-prime-single-4.jpg"],
  "sigma-18-35mm": ["/equipment/sigma-18-35mm-2.jpg", "/equipment/sigma-18-35mm-3.jpg", "/equipment/sigma-18-35mm-4.jpg", "/equipment/sigma-18-35mm-5.jpg"],
  "dzofilm-vespid-prime-set-16-125mm": ["/equipment/dzofilm-vespid-prime-set-16-125mm-2.jpg", "/equipment/dzofilm-vespid-prime-set-16-125mm-3.jpg", "/equipment/dzofilm-vespid-prime-set-16-125mm-4.webp"],
  "dzofilm-pictor-zoom-50-125mm-t2-8": ["/equipment/dzofilm-pictor-zoom-50-125mm-t2-8-2.jpg"],
  "arri-distagon-12mm": ["/equipment/arri-distagon-12mm-2.jpg", "/equipment/arri-distagon-12mm-3.jpg", "/equipment/arri-distagon-12mm-4.jpg", "/equipment/arri-distagon-12mm.webp"],
  "laowa-12mm-ef": ["/equipment/laowa-12mm-ef-2.jpg", "/equipment/laowa-12mm-ef-3.jpg", "/equipment/laowa-12mm-ef-4.jpg"],
  "canon-24-105mm": ["/equipment/canon-24-105mm-2.jpg", "/equipment/canon-24-105mm-3.jpg", "/equipment/canon-24-105mm-4.jpg"],
  "canon-70-200mm": ["/equipment/canon-70-200mm-2.png"],
  "aputure-600d": ["/equipment/aputure-600d-2.jpg", "/equipment/aputure-600d-3.webp", "/equipment/aputure-600d-4.webp", "/equipment/aputure-600d-5.webp"],
  "aputure-600x": ["/equipment/aputure-600x-2.webp", "/equipment/aputure-600x-3.webp", "/equipment/aputure-600x-4.webp", "/equipment/aputure-600x.jpg"],
  "amaran-200x-s": ["/equipment/amaran-200x-s-2.webp", "/equipment/amaran-200x-s-3.webp", "/equipment/amaran-200x-s-4.webp"],
  "arri-4k-hmi-m40": ["/equipment/arri-4k-hmi-m40-2.jpg", "/equipment/arri-4k-hmi-m40-3.jpg", "/equipment/arri-4k-hmi-m40.jpg"],
  "nanlux-evoke-2400b": ["/equipment/nanlux-evoke-2400b-2.webp", "/equipment/nanlux-evoke-2400b-3.webp"],
  "aputure-ls-1200x": ["/equipment/aputure-ls-1200x-2.webp", "/equipment/aputure-ls-1200x-3.webp", "/equipment/aputure-ls-1200x-4.webp"],
  "aputure-ls-1000c": ["/equipment/aputure-ls-1000c-2.webp", "/equipment/aputure-ls-1000c-3.webp"],
  "aputure-ls-1200d": ["/equipment/aputure-ls-1200d-2.webp", "/equipment/aputure-ls-1200d-3.webp"],
  "aputure-ls-600c": ["/equipment/aputure-ls-600c-2.webp", "/equipment/aputure-ls-600c-3.webp", "/equipment/aputure-ls-600c-4.webp"],
  "aputure-ls-300d-ii": ["/equipment/aputure-ls-300d-ii-2.webp", "/equipment/aputure-ls-300d-ii-3.webp"],
  "aputure-ls-120d-ii": ["/equipment/aputure-ls-120d-ii-2.webp"],
  "aputure-nova-p300c": ["/equipment/aputure-nova-p300c-2.webp", "/equipment/aputure-nova-p300c-3.webp"],
  "aputure-mc-ls-mini": ["/equipment/aputure-mc-ls-mini-3.webp", "/equipment/aputure-mc-ls-mini-4.webp"],
  "amaran-f22c": ["/equipment/amaran-f22c-2.webp", "/equipment/amaran-f22c-3.webp", "/equipment/amaran-f22c-4.webp"],
  "amaran-300c": ["/equipment/amaran-300c-2.webp", "/equipment/amaran-300c-3.webp", "/equipment/amaran-300c-4.webp"],
  "amaran-150c": ["/equipment/amaran-150c-2.webp", "/equipment/amaran-150c-3.webp"],
  "reflector": ["/equipment/reflector-2.jpg"],
  "wireless-focus-system": ["/equipment/wireless-focus-system-2.jpg"],
  "wireless-directors-monitor-double": ["/equipment/wireless-directors-monitor-single.webp"],
  "wireless-directors-monitor": ["/equipment/wireless-directors-monitor-single-2.jpg"],
  "cage-directors-monitor-hollyland": ["/equipment/cage-directors-monitor-hollyland-2.jpg"],
  "camera-cart": ["/equipment/camera-cart-2.jpeg"],
  "c-stand-kit": ["/equipment/c-stand-kit-2.webp"],
  "boom-mic": ["/equipment/boom-mic-2.jpeg"],
  "godox-tl120": ["/equipment/godox-tl120-2.jpg"],
  "american-stand": ["/equipment/american-stand-2.webp"],
  "heavy-duty-tripod": ["/equipment/heavy-duty-tripod-2.jpg"],
  "smallhd-dir-monitor": ["/equipment/smallhd-dir-monitor-2.jpeg"],
  "mini-jib-12ft": ["/equipment/mini-jib-12ft-2.jpg"],
  "retractable-jib": ["/equipment/retractable-jib-2.jpeg"],
  "smoke-machine": ["/equipment/smoke-machine-2.jpg"],
  "haze-machine": ["/equipment/haze-machine-2.jpeg"],
  "zoom-recorder": ["/equipment/zoom-recorder-2.png"],
  "dji-rs3-pro-gimbal": ["/equipment/dji-rs3-pro-gimbal-2.webp"],
  "dji-rs3-pro-ring-grip": ["/equipment/dji-rs3-pro-ring-grip-2.jpeg"],
  "tiffen-glimmerglass": ["/equipment/tiffen-black-satin-1.png"],
  "tiffen-black-satin": ["/equipment/tiffen-black-satin-2.jpg"],
  "tiffen-hollywood-black-magic": ["/equipment/tiffen-black-satin-2.jpg"],
  "tiffen-black-pro-mist": ["/equipment/tiffen-black-satin-1.png"],
  "tiffen-nd-filter-single": ["/equipment/tiffen-black-satin-2.jpg"],
  "circular-polarizer": ["/equipment/tiffen-glimmerglass.jpg"],
  "rota-polarizer": ["/equipment/rota-polarizer-2.jpeg"],
  "pyro-7-s-transmitter": ["/equipment/pyro-7-s-transmitter-2.jpg"],
  "hollyland-mars-400-transmitter": ["/equipment/hollyland-mars-400-transmitter-2.jpg"],
  "dji-mic": ["/equipment/dji-mic-2.jpg", "/equipment/dji-mic-3.jpg"],
  "moma-solidcom-se-5s": ["/equipment/moma-solidcom-se-5s-2.jpeg"],
  "hollyland-solidcom-se-pro-9s": ["/equipment/hollyland-solidcom-se-pro-9s-2.jpg"],
  "sennheiser-lapel-mic": ["/equipment/sennheiser-lapel-mic-2.jpeg"],
  "godox-airtube-light": ["/equipment/godox-airtube-light-2.webp", "/equipment/godox-airtube-light-3.webp", "/equipment/godox-airtube-light-4.webp"],
  "godox-mat-light-2x2": ["/equipment/godox-mat-light-2x2-2.jpeg"],
  "infinibar-full-set": ["/equipment/infinibar-full-set-2.webp", "/equipment/infinibar-full-set-3.webp", "/equipment/infinibar-full-set-4.webp"],
  "nanlite-fc-720b": ["/equipment/nanlite-fc-720b-2.jpeg"],
  "nanlite-pavotube-4ft": ["/equipment/nanlite-pavotube-4ft-2.jpg"],
  "nanlite-f60": ["/equipment/nanlite-f60-2.jpg"],
  "nanlite-pavotube-1ft": ["/equipment/nanlite-pavotube-1ft-3.webp"],
  "freefly-movi-pro": ["/equipment/freefly-movi-pro-2.jpg", "/equipment/freefly-movi-pro-3.jpg"],
  "sachtler-video-25-plus-tripod": ["/equipment/sachtler-video-25-plus-tripod-2.jpg", "/equipment/sachtler-video-25-plus-tripod-3.jpg"],
  "manfrotto-116-mrk3": ["/equipment/manfrotto-116-mrk3-2.jpg"],
  "manfrotto-546gb": ["/equipment/manfrotto-546gb-2.jpg", "/equipment/manfrotto-546gb-3.jpg"],
  "smallrig-tripod": ["/equipment/smallrig-tripod-2.jpg", "/equipment/smallrig-tripod-3.jpg"],
  "hi-hat": ["/equipment/hi-hat-2.webp"],
  "cine-saddle": ["/equipment/cine-saddle-2.webp", "/equipment/cine-saddle-3.webp"],
  "dana-dolly-slider": ["/equipment/dana-dolly-slider-2.jpg"],
  "atomos-sumo-19-monitor": ["/equipment/atomos-sumo-19-monitor-2.webp", "/equipment/atomos-sumo-19-monitor-3.webp"],
  "lidar-focus-pro": ["/equipment/lidar-focus-pro-2.webp", "/equipment/lidar-focus-pro-3.webp"],
  "wooden-camera-universal-matte-box": ["/equipment/wooden-camera-universal-matte-box-2.webp", "/equipment/wooden-camera-universal-matte-box-3.webp"],
  "tilta-mirage-matte-box-w-vnd": ["/equipment/tilta-mirage-matte-box-w-vnd-2.jpg"],
  "tilta-3-way-matte-box": ["/equipment/tilta-3-way-matte-box-2.webp", "/equipment/tilta-3-way-matte-box-3.webp", "/equipment/tilta-3-way-matte-box-4.webp"],
  "tilta-mini-matte-box": ["/equipment/tilta-mini-matte-box-4.webp"],
  "12x12ft-butterfly": ["/equipment/butterfly-frame-kit.jpg"],
  "8x8ft-butterfly": ["/equipment/butterfly-frame-kit.jpg"],
  "flags-set": ["/equipment/flags-set-2.jpg", "/equipment/flags-set-3.webp"],
  "floppy": ["/equipment/floppy-2.jpg"],
  "dji-ronin-2": ["/equipment/dji-ronin-2-2.jpg", "/equipment/dji-ronin-2-3.jpg", "/equipment/dji-ronin-2-4.webp"],
  "dji-rs3-pro-with-ring": ["/equipment/dji-rs3-pro-combo-with-ring-2.webp", "/equipment/dji-rs3-pro-combo-with-ring-3.jpg", "/equipment/dji-rs3-pro-combo-with-ring-4.webp", "/equipment/dji-rs3-pro-combo-with-ring-5.webp"],
  "ez-fx-slider": ["/equipment/ez-fx-slider-2.jpg"],
  "6x6ft-egg-crate": ["/equipment/6x6ft-egg-crate-2.jpg"],
  "8x8ft-egg-crate": ["/equipment/8x8ft-egg-crate-2.jpg"],
};

/** Every real photo for a product — main image first — or [] when there's none. */
export function getProductGallery(productSlug: string): string[] {
  const main = productImages[productSlug];
  return main ? [main, ...(extraProductImages[productSlug] ?? [])] : [];
}

/**
 * Photos that are wider or taller than the catalogue card's frame and would be
 * cropped badly by "cover" (e.g. a five-lens set shot in a grid). Cards show
 * these whole, on white, instead.
 */
export const showWholeOnCard = new Set<string>([
  "dzofilm-arles-prime-set-25-35-50-75-100mm",
  "dzofilm-arles-prime-single",
  "dzofilm-pictor-zoom-12-25mm-t2-8",
  "dzofilm-pictor-zoom-50-125mm-t2-8",
  "dzofilm-pictor-zoom-20-55mm-t2-8",
  "sigma-18-35mm",
  "arri-distagon-12mm",
]);

/**
 * Resolves a product's real photo, when it has one. No generic category
 * stock-photo fallback — a product with no real photo gets MediaPlaceholder's
 * logo placeholder instead of a stand-in picture of different gear.
 */
export function getProductImage(productSlug: string): string | undefined {
  // A photo set in admin wins over the built-in editorial one.
  return getLiveFields(productSlug)?.imageUrl ?? productImages[productSlug];
}

/**
 * Products with real OUTTA-supplied photography: an isolated studio shot
 * (transparent or plain-white background) rather than the Pexels
 * lifestyle/location stock used everywhere else. The PDP gallery renders
 * these with object-contain (the whole unit visible, nothing cropped)
 * instead of object-cover.
 */
export const isolatedProductPhotos = new Set<string>([
  "cage-directors-monitor-hollyland",
  "canon-70-200mm",
  "arri-alexa-mini",
  "arri-alexa-mini-lf",
  "red-komodo",
  "sony-fx3",
  "sony-fx3-body-only",
  "sony-fx5",
  "sony-fx6",
  "dzofilm-arles-prime-set-25-35-50-75-100mm",
  "dzofilm-arles-prime-single",
  "dzofilm-pictor-zoom-12-25mm-t2-8",
  "dzofilm-pictor-zoom-50-125mm-t2-8",
  "dzofilm-pictor-zoom-20-55mm-t2-8",
  "sachtler-video-25-plus-tripod",
  "blackmagic-6k-pro",
  "blackmagic-6k",
  "blackmagic-pyxis-6k",
  "blackmagic-pyxis-6k-body-only",
  "red-helium",
  "dzofilm-vespid-prime-set-16-125mm",
  "arri-distagon-12mm",
  "sigma-18-35mm",
  "aputure-600d",
  "aputure-nova-p300c",
  "amaran-200x-s",
  "amaran-150c",
  "c-stand-kit",
  "wooden-camera-universal-matte-box",
  "tiffen-black-pro-mist",
  "tiffen-black-satin",
  "smallhd-dir-monitor",
  "atomos-sumo-19-monitor",
]);
