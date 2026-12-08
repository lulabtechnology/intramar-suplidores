import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { site } from "@/data/site";

export type Breadcrumb = { label: string; href: string };

export default function Breadcrumbs({ items }: { items: Breadcrumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: new URL(href, site.url).href,
    })),
  };

  return (
    <nav aria-label="Ruta de navegación" className="text-xs font-medium text-slate-600">
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-2">
        {items.map(({ label, href }, index) => (
          <li key={href} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === items.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : (
              <Link href={href} className="underline-offset-4 hover:underline">
                {label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
