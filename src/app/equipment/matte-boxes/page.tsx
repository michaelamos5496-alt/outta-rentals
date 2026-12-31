import type { Metadata } from "next";

import { fetchProductsByCategory } from "@/lib/catalogue/db";
import { CatalogueView } from "@/components/catalogue/catalogue-view";

export const revalidate = 86400; // daily safety net — admin edits refresh it straight away (see revalidateStorefront)

export const metadata: Metadata = {
  title: "Matte Boxes",
  description: "Lens shading and filter-mounting systems.",
  alternates: { canonical: "/equipment/matte-boxes" },
};

export default async function MatteBoxesPage() {
  const products = await fetchProductsByCategory("matte-boxes");
  return <CatalogueView products={products} lockedCategory="matte-boxes" />;
}
