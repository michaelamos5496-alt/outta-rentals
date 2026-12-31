import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { loadLiveCatalogue } from "@/lib/catalogue/live-server";
import { toChooserData } from "@/lib/packages/chooser";
import { FeaturedEquipment } from "@/components/sections/featured-equipment";
import { CategoryExperience } from "@/components/sections/category-experience";
import { WorkShowcase } from "@/components/sections/work-showcase";
import { showWorkSection } from "@/config/site";
import { BrandMarquee } from "@/components/sections/brand-marquee";
import { SimulatorCta } from "@/components/sections/simulator-cta";
import { ContactSection } from "@/components/sections/contact-section";
import { FinalCta } from "@/components/sections/final-cta";
import { fetchAllProducts } from "@/lib/catalogue/db";
import { getAllPackages } from "@/lib/packages";

// Statically imported (not next/dynamic) — this tree is passed as `children`
// into SmoothScroll (a "use client" wrapper) now that the homepage has
// smooth scroll too, and next/dynamic() elements passed as children into a
// client component duplicate on the server→client boundary in this Next.js
// version (confirmed: 9 children resolved as 17). Static imports sidestep it.

/**
 * The hero banner and the thumbnail strip under it show this fixed set, in
 * this order — they do NOT pick up new equipment automatically, so photos
 * added to the catalogue later never appear on the homepage banner. To
 * change what the hero shows, edit this list.
 */
const HERO_SLUGS = [
  "sony-fx3",
  "sony-fx6",
  "aputure-600d",
  "aputure-600x",
  "amaran-200x-s",
  "c-stand-kit",
  "arri-alexa-mini",
  "red-helium",
  "blackmagic-6k",
  "blackmagic-pyxis-6k",
  "dzofilm-vespid-prime-set-16-125mm",
  "dzofilm-pictor-zoom-12-25mm-t2-8",
  "dzofilm-pictor-zoom-20-55mm-t2-8",
  "laowa-12mm-ef",
  "sigma-18-35mm",
  "heavy-duty-tripod",
];

// Set here, not in the root layout: a layout canonical is inherited by every
// page without its own, which tells Google they are all copies of the homepage.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const products = await fetchAllProducts();
  await loadLiveCatalogue();
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const spotlightProducts = HERO_SLUGS.flatMap((slug) => {
    const product = bySlug.get(slug);
    return product ? [product] : [];
  });

  // The grid below is a pull from the preset production packages rather
  // than individual equipment, so it reads as "the kit for your shoot"
  // instead of a second product list. getAllPackages() only returns the
  // packages OUTTA has sent real pricing for — see LIVE_PACKAGE_SLUGS in
  // src/lib/packages/index.ts.
  const featuredPackages = getAllPackages();

  return (
    // The homepage stays focused on the rental itself — browse-by-category
    // right under the hero, featured picks further down. Kit-building lives
    // on its own page (/packages) rather than being duplicated here, and
    // category browsing now lives in the navbar's Equipment mega menu
    // instead of a second chip row on the homepage.
    <div className="flex flex-col">
      <Hero products={spotlightProducts} />
      <CategoryExperience products={products} />
      <FeaturedEquipment packages={toChooserData(featuredPackages)} />
      {showWorkSection ? <WorkShowcase /> : null}
      <SimulatorCta />
      <BrandMarquee />
      <FinalCta />
      <ContactSection headingLevel="h2" compact />
    </div>
  );
}
