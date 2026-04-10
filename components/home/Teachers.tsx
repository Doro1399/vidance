import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { teachers } from "@/data/mock";

export function Teachers() {
  const t = teachers[0];

  return (
    <section className="py-20 md:py-28 bg-cream-50 border-y border-[var(--border-hairline)]">
      <Container>
        <SectionHeading
          eyebrow="Equipo"
          title="Maestras, maestros y línea artística"
          description="Priorizamos formación continua y afinidad con los valores del estudio. La experiencia en escena importa; la manera de enseñar, aún más."
        />
        <div className="mt-12 max-w-3xl rounded-2xl border border-[var(--border-hairline)] bg-cream-100 px-8 py-10 md:px-12 md:py-12 shadow-soft">
          <h3 className="font-display text-2xl text-ink">{t.name}</h3>
          <p className="mt-2 text-sm font-medium text-gold">{t.role}</p>
          <p className="mt-6 text-ink-muted leading-relaxed">{t.bio}</p>
        </div>
      </Container>
    </section>
  );
}
