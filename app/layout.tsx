import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-PA">
      <body className="min-h-screen font-sans antialiased text-slate-900">
        <a href="#contenido" className="skip-link">Ir al contenido</a>
        <Navbar />
        <main id="contenido" className="min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
