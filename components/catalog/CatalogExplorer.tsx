"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { catalog } from "@/data/catalog";
import { normalizeText } from "@/lib/text";

export default function CatalogExplorer() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const query = normalizeText(search);
    const categories = category === "all" ? catalog : catalog.filter(({ slug }) => slug === category);
    if (!query) return categories;

    return categories
      .map((entry) => {
        if (normalizeText(entry.name).includes(query)) return entry;
        const items = entry.items.filter((item) => normalizeText(item).includes(query));
        return { ...entry, items };
      })
      .filter(({ items }) => items.length > 0);
  }, [search, category]);

  return (
    <section aria-label="Buscar en el catálogo">
      <Container className="py-10">
        <div className="surface p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <label className="text-sm font-semibold text-slate-700 md:col-span-2">
              Buscar producto
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Ej. lámparas, filtros, guantes"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:ring-2 focus:ring-sky-200"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Categoría
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:ring-2 focus:ring-sky-200"
              >
                <option value="all">Todas</option>
                {catalog.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
              </select>
            </label>
          </div>

          <div className="mt-6 hairline" />

          {filtered.length === 0 && (
            <p role="status" className="mt-6 text-sm text-slate-700">
              No encontramos productos. Prueba otro término o cambia de categoría.
            </p>
          )}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filtered.map(({ slug, name, description, items }) => (
              <Link
                key={slug}
                href={`/products/${slug}`}
                className="surface surface-hover block p-6"
              >
                <h2 className="text-lg font-extrabold text-slate-900">{name}</h2>
                <p className="mt-2 text-sm text-slate-700">{description}</p>
                <p className="mt-4 text-sm text-slate-700">
                  {items.slice(0, 6).join(", ")}{items.length > 6 ? "…" : ""}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
