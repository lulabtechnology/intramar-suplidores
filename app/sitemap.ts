import type { MetadataRoute } from "next";
import { catalog } from "@/data/catalog";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/products",
    "/about",
    "/contact"
  ];

  const categoryRoutes = catalog.map((category) => `/products/${category.slug}`);

  return [...staticRoutes, ...categoryRoutes].map((path) => ({ url: `${site.url}${path}` }));
}
