import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/mock";

export function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Testimonios"
          title="Lo que dicen quienes ya entrenan con nosotros"
          description="Opiniones reales de un entorno cuidado. (Textos de demostración para la maqueta.)"
          align="center"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-8 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-out flex flex-col"
            >
              <blockquote className="text-ink-muted leading-relaxed text-[0.95rem] flex-1">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-[var(--border-hairline)]">
                <p className="font-medium text-ink text-sm">{t.name}</p>
                <p className="text-xs text-ink-subtle mt-1">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
