import type { Metadata } from "next";
import HomeContent from "@/components/homeContent";
import PageLayout from "@/components/PageLayout";
import { SITE_URL, SOCIAL_LINKS } from "@/lib/constants";
import { getAllProjectsMeta } from "@/lib/projects";
import { getAllWritingsMeta } from "@/lib/writings";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kiryl Kavalenka",
  alternateName: "kkrll",
  jobTitle: "Product Designer",
  description:
    "Product designer at Zing Coach. I write about design and engineering, and make prints and small tools.",
  url: SITE_URL,
  sameAs: Object.values(SOCIAL_LINKS),
  worksFor: {
    "@type": "Organization",
    name: "Zing Coach",
    url: "https://www.zing.coach/",
  },
};

export default async function Home() {
  const writings = getAllWritingsMeta(5);
  const allProjects = getAllProjectsMeta();
  const isPrint = (p: (typeof allProjects)[number]) =>
    "projectType" in p && p.projectType === "Series of prints";
  const projects = allProjects.filter((p) => !isPrint(p));
  const prints = allProjects.filter(isPrint);

  return (
    <PageLayout hideNav>
      <link rel="me" href="https://portfolios.here/kiryl-kavalenka" />
      <script
        type="application/ld+json"
        /** biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, < escaped */
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <h1 className="sr-only">Kiryl Kavalenka — product designer</h1>
      <div className="absolute lg:hidden z-[5] left-0 right-0 top-0 h-16 bg-gradient-to-b from-background to-transparent opacity-80" />
      <HomeContent projects={projects} prints={prints} writings={writings} />
    </PageLayout>
  );
}
