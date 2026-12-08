import Image from "next/image";
import Container from "@/components/Container";
import ProductCard from "@/components/catalog/ProductCard";
import { products } from "@/data/catalog";
import { site } from "@/data/site";

const featured = [
  {
    product: products.fan,
    category: { slug: "energia-solar-renovable", name: "Energía solar y renovable" },
  },
  {
    product: products.tent,
    category: { slug: "kits", name: "Kits de emergencia" },
  },
  {
    product: products.chainsaw,
    category: { slug: "agricolas", name: "Maquinaria e insumos agrícolas" },
  },
];

export default function FeaturedSolar() {
  return (
    <section id="astra" className="scroll-mt-24 border-t border-slate-200/70">
      <Container className="py-12 md:py-16">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Image
            src={site.images.astra}
            alt="ASTRA"
            width={164}
            height={63}
            className="h-auto w-28 shrink-0 md:w-36"
          />
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              Distribuidor exclusivo de ASTRA
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700">
              Cotiza lámparas solares, ventiladores recargables, carpas de emergencia,
              maquinaria agrícola y equipos de laboratorio ASTRA al por mayor.
            </p>
          </div>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ product, category }) => (
            <ProductCard key={product.name} product={product} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
