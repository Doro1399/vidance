import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { contactInfo, socialLinks } from "@/data/mock";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos para primera clase, niveles o visita al estudio Vidance en Ciudad de México.",
};

export default function ContactPage() {
  return (
    <div className="py-14 md:py-20">
      <Container>
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contacto"
              title="Escríbenos con tranquilidad"
              description="Cuéntanos qué buscas — primera clase, cambio de nivel o una visita al estudio. Respondemos en horario de oficina."
            />
            <address className="mt-10 not-italic space-y-4 text-ink-muted text-sm leading-relaxed">
              <p>{contactInfo.address}</p>
              <p>
                <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="hover:text-ink transition-colors">
                  {contactInfo.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-ink transition-colors">
                  {contactInfo.email}
                </a>
              </p>
              <p className="text-ink-subtle">{contactInfo.hours}</p>
            </address>
            <div className="mt-8 flex flex-wrap gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-ink border-b border-ink/15 hover:border-gold hover:text-plum transition-all pb-0.5"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
