import { showWorkSection } from "@/config/site";
import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";
import { categorySlugs } from "@/lib/catalogue/categories";
import { fetchAllProducts } from "@/lib/catalogue/db";
import { getAllPackages } from "@/lib/packages";
import { rentPages } from "@/lib/content/rent-pages";
import { workProjects } from "@/lib/content/work";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await fetchAllProducts();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/equipment`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/packages`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/camera-simulators`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/services`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/services/production-support`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/services/delivery-collection`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    ...(showWorkSection
      ? [
          { url: `${SITE_URL}/work`, changeFrequency: "weekly" as const, priority: 0.6 },
          ...workProjects.map((p) => ({
            url: `${SITE_URL}/work/${p.slug}`,
            changeFrequency: "monthly" as const,
            priority: 0.5,
          })),
        ]
      : []),
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/legal/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/legal/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/legal/rental-terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categorySlugs.map((slug) => ({
    url: `${SITE_URL}/equipment/${slug}`,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const lensTypeRoutes: MetadataRoute.Sitemap = ["cine-lens", "photo-lens"].map((type) => ({
    url: `${SITE_URL}/equipment/lenses/${type}`,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const rentRoutes: MetadataRoute.Sitemap = rentPages.map((p) => ({
    url: `${SITE_URL}/rent/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/equipment/${product.slug}`,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const packageRoutes: MetadataRoute.Sitemap = getAllPackages().map((pkg) => ({
    url: `${SITE_URL}/packages/${pkg.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...rentRoutes, ...categoryRoutes, ...lensTypeRoutes, ...productRoutes, ...packageRoutes];
}
