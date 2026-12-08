import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function Hero() {
  const quoteUrl = buildWhatsAppLink(site.whatsappPhone, "Hola, quisiera una cotización al por mayor.");

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={site.images.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-white/95" />
      </div>

      <Container className="relative py-14 md:py-20">
        <h1 className="max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-6xl">
          {site.slogan}
        </h1>
        <p lang="en" className="mt-4 text-base font-bold tracking-wide text-sky-800 md:text-xl">
          {site.sloganEn}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-800 md:text-lg">
          Distribuimos al por mayor suministros para emergencias y ayuda humanitaria en Panamá.
          Somos distribuidores exclusivos de ASTRA.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={quoteUrl}>Cotizar por WhatsApp</ButtonLink>
          <ButtonLink href="/products" variant="secondary">Ver catálogo de productos</ButtonLink>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          <div className="surface p-5">
            <p className="text-sm font-bold text-slate-900">Teléfonos</p>
            <ul className="mt-2 space-y-1 text-sm font-semibold text-slate-700">
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:underline">{phone}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="surface p-5">
            <p className="text-sm font-bold text-slate-900">Correo electrónico</p>
            <a href={`mailto:${site.emails[0]}`} className="mt-2 block break-words text-sm font-semibold text-slate-700 hover:underline">
              {site.emails[0]}
            </a>
          </div>
          <div className="surface p-5">
            <p className="text-sm font-bold text-slate-900">Oficina</p>
            <Link href="/contact" className="mt-2 block text-sm text-slate-700 hover:underline">{site.address}</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
