import { site } from "@/data/site";

export type CatalogProduct = {
  name: string;
  image: string;
  description: string;
};

export type CatalogCategory = {
  slug: string;
  name: string;
  description: string;
  items: string[];
  photos?: CatalogProduct[];
};

export const products = {
  lamp: {
    name: "Lámpara solar portátil",
    image: site.images.solarLamp1,
    description: "Iluminación portátil con recarga solar.",
  },
  dryer: {
    name: "Deshidratador solar para alimentos",
    image: site.images.solarLamp2,
    description: "Equipo para secado de alimentos con energía solar.",
  },
  fan: {
    name: "Ventilador recargable ASTRA de 14 pulgadas",
    image: "/images/products/astra-ventilador-14.jpg",
    description: "Ventilador de mesa recargable para hogares, oficinas y puestos de atención.",
  },
  tent: {
    name: "Carpa de emergencia ASTRA",
    image: "/images/products/astra-carpa-emergencia.jpg",
    description: "Refugio temporal para operativos de ayuda humanitaria y respuesta a emergencias.",
  },
  agriculturalEquipment: {
    name: "Equipo agrícola ASTRA",
    image: "/images/products/astra-equipo-agricola.jpg",
    description: "Consulta los modelos y opciones de maquinaria para operaciones agrícolas.",
  },
  chainsaw: {
    name: "Motosierra ASTRA",
    image: "/images/products/astra-motosierra.jpg",
    description: "Herramienta motorizada para trabajos agrícolas.",
  },
  backpackSprayer: {
    name: "Mochila de fumigación ASTRA de 20 litros",
    image: "/images/products/astra-mochila-fumigacion-20-litros.jpg",
    description: "Pulverizador de mochila para uso agrícola y doméstico.",
  },
  moistureMeter: {
    name: "Medidor de humedad de granos ASTRA",
    image: "/images/products/astra-medidor-humedad.jpg",
    description: "Analizador de humedad para muestras de granos.",
  },
  shaker: {
    name: "Agitador de laboratorio ASTRA",
    image: "/images/products/astra-agitador.jpg",
    description: "Equipo de mesa para agitar muestras en matraces.",
  },
} satisfies Record<string, CatalogProduct>;

export const catalog: CatalogCategory[] = [
  {
    slug: "textiles",
    name: "Textiles",
    description: "Prendas, uniformes, mantas térmicas y textiles para operaciones y kits de ayuda humanitaria.",
    items: [
      "Camisetas",
      "Chaquetas",
      "Sudaderas",
      "Overoles",
      "Chalecos",
      "Uniformes",
      "Sábanas",
      "Toallas",
      "Mantas",
      "Mantas térmicas",
    ],
  },
  {
    slug: "insumos-marinos",
    name: "Insumos marinos",
    description: "Chalecos y botes salvavidas, motores, muelles flotantes y equipamiento de buceo en Panamá.",
    items: [
      "Chalecos salvavidas",
      "Botes salvavidas",
      "Motores",
      "Accesorios para buceo",
      "Sogas",
      "Sogas marinas",
      "Muelles flotantes",
    ],
  },
  {
    slug: "insumos-vectores",
    name: "Insumos para control de vectores",
    description: "Repelentes, mosquiteros y equipos de fumigación para programas de control de mosquitos.",
    items: [
      "Repelentes para adultos y niños",
      "Toallitas antimosquitos",
      "Inciensos antimosquitos",
      "Accesorios y pulseras antimosquitos",
      "Mosquiteros",
      "Mochilas de fumigación con carga solar",
    ],
  },
  {
    slug: "kits",
    name: "Kits de emergencia",
    description: "Kits de primeros auxilios, refugio, higiene, agua y alimentación para respuesta a emergencias.",
    items: [
      "Kit de primeros auxilios para mochila de emergencia",
      "Kits de refugio (shelter kits)",
      "Kits de agua (water kits)",
      "Kits de limpieza (cleaning kits)",
      "Kits para control de vectores",
      "Kits de higiene",
      "Kits de alimentos",
      "Kits para bebés",
      "Kits para adultos mayores",
      "Kits para el hogar",
      "Dream Kits",
      products.tent.name,
    ],
    photos: [products.tent],
  },
  {
    slug: "agua",
    name: "Agua",
    description: "Suministros para purificación y almacenamiento de agua, como filtros, pastillas, tanques y bidones.",
    items: [
      "Pastillas purificadoras",
      "Aqua Gard",
      "Pastillas de cloro",
      "Filtros",
      "Filtros solares para purificación de agua de río y de mar",
      "Tanques de agua",
      "Bidones de 5 litros",
    ],
  },
  {
    slug: "plasticos",
    name: "Plásticos",
    description: "Cubos, envases para alimentos, equipamiento para parques y suministros escolares al por mayor.",
    items: [
      "Juguetes",
      "Cubos de 5 litros",
      "Envases para alimentos",
      "Parques para niños",
      "Insumos escolares",
      "Mochilas",
    ],
  },
  {
    slug: "seguridad-proteccion",
    name: "Seguridad y protección",
    description: "Guantes, mascarillas, geles para manos y ropa desechable para organizaciones y equipos de trabajo.",
    items: [
      "Guantes",
      "Guantes de seguridad",
      "Mascarillas",
      "Geles para manos",
      "Batas desechables",
      "Ropa desechable",
    ],
  },
  {
    slug: "energia-solar-renovable",
    name: "Energía solar y renovable",
    description: "Lámparas solares ASTRA, ventiladores recargables, paneles y estaciones de energía en Panamá.",
    items: [
      "Lámparas solares ASTRA",
      products.fan.name,
      products.lamp.name,
      products.dryer.name,
      "Paneles solares",
      "Estaciones de energía",
      "Abanicos",
      "Neveras",
      "Radios solares",
      "Biodigestores",
      "Carpas",
      "Lonas",
    ],
    photos: [products.fan, products.lamp, products.dryer],
  },
  {
    slug: "agricolas",
    name: "Maquinaria e insumos agrícolas",
    description: "Maquinaria ASTRA, herramientas, mochilas de fumigación e insumos para proyectos agrícolas.",
    items: [
      products.backpackSprayer.name,
      products.chainsaw.name,
      products.agriculturalEquipment.name,
      products.moistureMeter.name,
      "Mochilas de fumigación",
      "Herramientas agrícolas",
      "Casas de cultivo",
      "Bebederos para animales",
      "Arados",
      "Sembradoras",
      "Fertilizantes",
      "Herbicidas",
      "Granos",
      "Semillas",
    ],
    photos: [products.backpackSprayer, products.agriculturalEquipment, products.chainsaw, products.moistureMeter],
  },
  {
    slug: "laboratorio-hospital",
    name: "Insumos de laboratorio y hospital",
    description: "Equipos de laboratorio y suministros hospitalarios al por mayor en Panamá, incluidos autoclaves y medidores de humedad.",
    items: [
      products.moistureMeter.name,
      products.shaker.name,
      "Autoclaves",
      "Bolsas para sangre",
      "Tanques de oxígeno",
      "Camas hospitalarias",
    ],
    photos: [products.moistureMeter, products.shaker],
  },
];
