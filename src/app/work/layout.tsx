import type { Metadata } from "next";

import { showWorkSection } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "A look at the productions OUTTA RENTALS equipment has supported, across commercial, documentary, music video and live production work.",
  // Sample projects only for now — see showWorkSection in src/config/site.ts.
  // Reachable by direct link for preview, but kept out of search results and
  // off the nav/homepage/sitemap until real productions are added.
  ...(showWorkSection ? {} : { robots: { index: false, follow: false } }),
  alternates: { canonical: "/work" },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
