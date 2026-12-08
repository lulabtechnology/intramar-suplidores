import Container from "@/components/Container";
import FadeIn from "@/components/motion/FadeIn";
import { mapUrl, site } from "@/data/site";

export default function MapEmbed() {
  const q = encodeURIComponent(site.address);
  const src = `https://www.google.com/maps?q=${q}&output=embed`;

  return (
    <section className="bg-transparent">
      <Container className="pb-16">
        <FadeIn>
          <div className="surface overflow-hidden">
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Oficina en Ciudad de Panamá
              </h2>
              <address className="mt-2 text-sm not-italic text-slate-700">
                {site.address}
              </address>
              <a href={mapUrl} className="mt-3 inline-block text-sm font-semibold text-sky-800 underline-offset-4 hover:underline">
                Ver dirección en Google Maps
              </a>
            </div>

            <div className="relative aspect-[16/10] w-full border-t border-slate-200/70 bg-white">
              <iframe
                title="Ubicación de la oficina de Intramar Suplidores"
                src={src}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
