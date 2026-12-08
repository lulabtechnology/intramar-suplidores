import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import type { CatalogProduct } from "@/data/catalog";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ProductCard({
  product,
  category,
}: {
  product: CatalogProduct;
  category?: { slug: string; name: string };
}) {
  const quoteUrl = buildWhatsAppLink(
    site.whatsappPhone,
    `Hola, quisiera cotizar al por mayor: ${product.name}.`
  );

  return (
    <article className="surface overflow-hidden">
      <div className="relative aspect-[4/3] border-b border-slate-100 bg-white">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 350px"
          className="object-contain p-3"
        />
      </div>
      <div className="p-5">
        <h3 className="text-base font-extrabold text-slate-900">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-700">{product.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
          <ButtonLink href={quoteUrl}>Cotizar</ButtonLink>
          {category && (
            <Link
              href={`/products/${category.slug}`}
              className="text-sm font-semibold text-sky-800 underline-offset-4 hover:underline"
            >
              {category.name}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
