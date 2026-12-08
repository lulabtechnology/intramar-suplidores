import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/catalog/ProductCard";
import ButtonLink from "@/components/ui/ButtonLink";
import { catalog } from "@/data/catalog";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type Props = { params: { category: string } };

function getCategory(slug: string) {
  const category = catalog.find((entry) => entry.slug === slug);
  if (!category) notFound();
  return category;
}

export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ category: slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: Props) {
  const { slug, name, description } = getCategory(params.category);
  return pageMetadata(`/products/${slug}`, `${name} en Panamá`, description);
}

export default function CategoryPage({ params }: Props) {
  const { slug, name, description, items, photos } = getCategory(params.category);
  const quoteUrl = buildWhatsAppLink(
    site.whatsappPhone,
    `Hola, quisiera cotizar al por mayor productos de la categoría «${name}».`
  );
  const quoteEmail = `mailto:${site.emails[0]}?subject=${encodeURIComponent(`Cotización al por mayor - ${name}`)}`;

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Productos", href: "/products" },
          { label: name, href: `/products/${slug}` },
        ]}
        title={name}
        description={description}
        imageSrc={site.images.hero}
      />

      <Container className="py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          <section className="surface p-6 md:p-8 lg:col-span-2">
            <h2 className="text-xl font-extrabold text-slate-900">Productos de esta categoría</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-sm text-slate-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="surface p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-slate-900">Cotizar al por mayor</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              Envíanos los productos, las cantidades y el destino para consultar disponibilidad y coordinar la entrega.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <ButtonLink href={quoteUrl}>WhatsApp</ButtonLink>
              <ButtonLink href={quoteEmail} variant="secondary">Correo</ButtonLink>
            </div>
          </section>
        </div>

        {!!photos?.length && (
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold text-slate-900">Fotos de productos</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((product) => <ProductCard key={product.name} product={product} />)}
            </div>
          </section>
        )}

        <nav aria-label="Seguir explorando" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-sky-800">
          <Link href="/products" className="underline-offset-4 hover:underline">Ver todas las categorías</Link>
          <Link href="/contact" className="underline-offset-4 hover:underline">Contactar a Intramar</Link>
        </nav>
      </Container>
    </>
  );
}
