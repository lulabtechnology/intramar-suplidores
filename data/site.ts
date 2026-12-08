const streetAddress = "PH Bay Mall, torre B, oficina 211, Avenida Balboa";
const city = "Ciudad de Panamá";

export const site = {
  name: "Intramar Suplidores",
  company: "Intramar Suplidores, S. A.",
  url: "https://intramarpty.com",
  description:
    "Distribuidor mayorista en Panamá de suministros para emergencias y ayuda humanitaria. Distribuidor exclusivo de ASTRA.",
  slogan: "SOLUCIONES PARA CADA EMERGENCIA!!!",
  sloganEn: "LOCAL EMERGENCY SOLUTIONS!!!",
  ruc: "R.U.C. 155751256-2-2024 D.V. 35",
  address: `${streetAddress}, ${city}, Panamá`,
  postalAddress: {
    streetAddress,
    addressLocality: city,
    addressRegion: "Panamá",
    addressCountry: "PA",
  },
  whatsappPhone: "+507 6534-3521",
  phones: ["+507 6534-3521", "+507 6671-2333"],
  emails: ["intramar28@gmail.com", "ventas@intramars.com"],

  images: {
    logo: "/images/brand/intramar-logo-retocado.png",
    astra: "/images/brand/astra-logo.png",
    hero: "/images/hero/hero.jpg",
    warehouse1: "/images/warehouse/warehouse-01.jpg",
    solarLamp1: "/images/products/solar-lamp-01.jpg",
    solarLamp2: "/images/products/solar-lamp-02.jpg",
    solarLamp3: "/images/products/solar-lamp-021.jpg",
    solarKit1: "/images/products/solar-kit-01.jpg",
    solarKit2: "/images/products/solar-kit-011.jpg",
    solarFan1: "/images/products/solar-fan-01.jpg",
    solarFan2: "/images/products/solar-fan-011.jpg",
    kits1: "/images/kits/kits-01.jpg",
  },
};

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
