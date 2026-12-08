import CatalogExplorer from "@/components/catalog/CatalogExplorer";
import PageHeader from "@/components/PageHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const title = "Catálogo de suministros al por mayor";
const description =
  "Encuentra kits de emergencia, productos ASTRA, maquinaria agrícola, soluciones de agua y energía solar, e insumos de laboratorio y hospital.";

export const metadata = pageMetadata("/products", title, description);

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Productos", href: "/products" },
        ]}
        title={title}
        description={description}
        imageSrc={site.images.hero}
      />
      <CatalogExplorer />
    </>
  );
}
