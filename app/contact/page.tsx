import PageHeader from "@/components/PageHeader";
import ContactCards from "@/components/ContactCards";
import MapEmbed from "@/components/MapEmbed";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const title = "Contacto y cotizaciones al por mayor";
const description = `Cotiza al por mayor por WhatsApp o correo. Visítanos en ${site.address}.`;

export const metadata = pageMetadata("/contact", title, description);

export default function ContactPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Contacto", href: "/contact" },
        ]}
        title={title}
        description="Cuéntanos qué productos necesitas, cuántas unidades y el destino de entrega para cotizar."
        imageSrc={site.images.hero}
      />
      <ContactCards />
      <MapEmbed />
    </>
  );
}
