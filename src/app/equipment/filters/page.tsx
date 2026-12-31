import type { Metadata } from "next";

import { fetchProductsByCategory } from "@/lib/catalogue/db";
import { CatalogueView } from "@/components/catalogue/catalogue-view";

export const revalidate = 86400; // daily safety net — admin edits refresh it straight away (see revalidateStorefront)

export const metadata: Metadata = {
  title: "Filters",
  description: "ND, diffusion and polarizing filters.",
  alternates: { canonical: "/equipment/filters" },
};

export default async function FiltersPage() {
  const products = await fetchProductsByCategory("filters");
  return <CatalogueView products={products} lockedCategory="filters" />;
}
