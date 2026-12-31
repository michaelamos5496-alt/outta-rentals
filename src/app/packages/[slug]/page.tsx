import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { loadLiveCatalogue } from "@/lib/catalogue/live-server";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { getPackageBySlug } from "@/lib/packages";
import { PackageTierSwitcher } from "@/components/packages/package-tier-switcher";

interface PackagePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tier?: string }>;
}

export async function generateMetadata({ params }: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  return {
    title: pkg ? `${pkg.name} Package` : "Package Not Found",
    description: pkg?.description,
    ...(pkg && { alternates: { canonical: `/packages/${pkg.slug}` } }),
  };
}

export default async function PackagePage({ params, searchParams }: PackagePageProps) {
  const { slug } = await params;
  const { tier } = await searchParams;
  await loadLiveCatalogue();
  const pkg = getPackageBySlug(slug);

  if (!pkg) notFound();

  return (
    <Container className="py-10 sm:py-14">
      <p className="text-small mb-6">
        <Link href="/packages" className="hover:text-foreground">
          Packages
        </Link>
        <span className="mx-2 text-muted-foreground/50">/</span>
        <span className="text-foreground">{pkg.name}</span>
      </p>

      <Heading level="h1" eyebrow="Production Package">
        {pkg.name} Package
      </Heading>
      <p className="text-body mt-4 max-w-xl">{pkg.description}</p>
      <p className="text-small mt-2 max-w-xl">
        Every item stays in the package, but you can swap any of them for
        similar equipment. The package discount applies to your new total.
      </p>

      <div className="mt-10 max-w-2xl">
        <PackageTierSwitcher packageSlug={pkg.slug} tiers={pkg.tiers} initialTierSlug={tier} />
      </div>
    </Container>
  );
}
