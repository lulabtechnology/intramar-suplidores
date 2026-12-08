import Hero from "@/components/Hero";
import FeaturedSolar from "@/components/FeaturedSolar";
import CategoryGrid from "@/components/CategoryGrid";
import WarehouseSection from "@/components/WarehouseSection";
import KitsShowcase from "@/components/KitsShowcase";
import WaterHygieneVector from "@/components/WaterHygieneVector";
import PartnerMarquee from "@/components/PartnerMarquee";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { mapUrl, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/", "Suministros de emergencia en Panamá", site.description);

const businessId = `${site.url}/#intramar`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: site.name,
      legalName: site.company,
      url: site.url,
      logo: `${site.url}${site.images.logo}`,
      description: site.description,
      telephone: site.whatsappPhone.replace(/[^\d+]/g, ""),
      email: site.emails[0],
      address: { "@type": "PostalAddress", ...site.postalAddress },
      hasMap: mapUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: "es-PA",
      publisher: { "@id": businessId },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <FeaturedSolar />
      <CategoryGrid />
      <WarehouseSection />
      <KitsShowcase />
      <WaterHygieneVector />
      <PartnerMarquee />
      <CTASection />
    </>
  );
}
