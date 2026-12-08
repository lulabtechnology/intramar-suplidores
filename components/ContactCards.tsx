import Container from "@/components/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ContactCards() {
  const whatsappUrl = buildWhatsAppLink(site.whatsappPhone, "Hola, quisiera una cotización al por mayor.");

  return (
    <Container className="py-12">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="surface p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-slate-900">Teléfonos</h2>
          <ul className="mt-3 space-y-2 text-sm font-semibold text-slate-800">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:underline">{phone}</a>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <ButtonLink href={whatsappUrl}>Escribir por WhatsApp</ButtonLink>
          </div>
        </section>
        <section className="surface p-6 md:p-8">
          <h2 className="text-xl font-extrabold text-slate-900">Correo electrónico</h2>
          <ul className="mt-3 space-y-2 break-words text-sm font-semibold text-slate-800">
            {site.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className="hover:underline">{email}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
  );
}
