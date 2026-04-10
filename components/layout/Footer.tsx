import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { contactInfo, socialLinks } from "@/data/mock";

const footerLinks = [
  { href: "/programs", label: "Programas" },
  { href: "/schedule", label: "Horarios" },
  { href: "/about", label: "Nosotros" },
  { href: "/studios", label: "Estudios" },
  { href: "/contact", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--border-hairline)] bg-cream-200/40">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-3xl text-ink hover:text-plum transition-colors duration-out inline-block"
            >
              Vidance
            </Link>
            <p className="mt-5 text-ink-muted leading-relaxed max-w-sm">
              Tres universos — Ballet, Latino y Suite — con la misma exigencia amable: técnica,
              presencia y cuidado del cuerpo.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-ink-muted hover:text-gold border-b border-transparent hover:border-gold/50 transition-all duration-out pb-0.5"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
              Explorar
            </p>
            <ul className="space-y-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-ink-muted hover:text-ink transition-colors duration-out"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
              Estudio
            </p>
            <address className="not-italic text-sm text-ink-muted space-y-2 leading-relaxed">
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
              <p className="pt-1 text-ink-subtle">{contactInfo.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-ink-subtle">
          <p>© {new Date().getFullYear()} Vidance. Todos los derechos reservados.</p>
          <p className="sm:text-right">Ciudad de México · Hecho con intención</p>
        </div>
      </Container>
    </footer>
  );
}
