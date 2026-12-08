import Link from "next/link";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const title = "Distribución mayorista en Panamá";
const description =
  "Intramar Suplidores es una empresa panameña de suministros para ayuda humanitaria y emergencias, y distribuidor exclusivo de ASTRA.";

export const metadata = pageMetadata("/about", title, description);

export default function AboutPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Sobre Intramar", href: "/about" },
        ]}
        title={title}
        description={description}
        imageSrc={site.images.hero}
      />

      <Container className="py-12">
        <section className="surface p-6 md:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{site.company}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700">
            Abastecemos a organizaciones locales e internacionales con kits de emergencia,
            suministros para agua, textiles, equipos de energía solar y productos agrícolas,
            de laboratorio y hospitalarios. Contamos con oficinas en Ciudad de Panamá y China,
            y bodegas en la Zona Libre de Colón.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700">
            Para solicitar una cotización al por mayor, indícanos los productos, las cantidades
            y el destino de entrega. Así podremos confirmar las opciones y la disponibilidad.
          </p>

          <div className="mt-6 grid gap-5 border-t border-slate-200 pt-6 text-sm md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-slate-900">Oficina</h3>
              <address className="mt-1 not-italic text-slate-700">{site.address}</address>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Registro fiscal</h3>
              <p className="mt-1 text-slate-700">{site.ruc}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-sky-800">
            <Link href="/products" className="underline-offset-4 hover:underline">Ver el catálogo mayorista</Link>
            <Link href="/#astra" className="underline-offset-4 hover:underline">Ver productos ASTRA</Link>
            <Link href="/contact" className="underline-offset-4 hover:underline">Contactar a Intramar</Link>
          </div>
        </section>
      </Container>
    </>
  );
}
