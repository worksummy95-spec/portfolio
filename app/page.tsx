import Hero from "@/components/sections/Hero";
import Method from "@/components/sections/Method";
import Work from "@/components/sections/Work";
import Evidence from "@/components/sections/Evidence";
import Legend from "@/components/sections/Legend";
import Systems from "@/components/sections/Systems";
import Builds from "@/components/sections/Builds";
import Capabilities from "@/components/sections/Capabilities";
import Record from "@/components/sections/Record";
import Marquee from "@/components/ui/Marquee";
import Pov from "@/components/sections/Pov";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { meta, site } from "@/lib/content";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: meta.name,
      url: site.url,
      jobTitle: meta.role,
      description: site.description,
      image: `${site.url}/assets/global/sumanth.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
      sameAs: [meta.linkedin],
      knowsAbout: ["Digital strategy", "Digital transformation", "Website governance", "SEO", "Business process improvement", "Marketing operations", "Governance", "AI-assisted business systems", "Brand strategy", "Corporate communications"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: meta.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <Method />
      <Work />
      <Evidence />
      <Legend />
      <Systems />
      <Builds />
      <Record />
      <Marquee />
      <div className="h-24 md:h-36" />
      <Capabilities />
      <Pov />
      <Contact />
    </>
  );
}
