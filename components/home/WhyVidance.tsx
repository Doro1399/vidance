import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const points = [
  {
    title: "Pedagogía ordenada",
    text:
      "Progresiones claras, vocabulario explícito y espacio para preguntar. Así se aprende sin adivinar.",
  },
  {
    title: "Cuerpo en primer plano",
    text:
      "Calentamientos completos, opciones cuando algo no encaja y un tono que invita a escucharte.",
  },
  {
    title: "Ambiente adulto",
    text:
      "Trato profesional, cero drama innecesario. Ideal si vuelves al baile o lo descubres tarde, sin pena.",
  },
];

export function WhyVidance() {
  return (
    <section className="py-20 md:py-28 bg-cream-200/35">
      <Container>
        <SectionHeading
          eyebrow="Por qué Vidance"
          title="Confianza que se siente desde la primera clase"
          description="No vendemos promesas imposibles: acompañamos procesos reales, con estructura y calidez."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {points.map((p) => (
            <li
              key={p.title}
              className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-7 shadow-soft hover:shadow-card hover:border-rose/25 transition-all duration-out"
            >
              <h3 className="font-display text-xl text-ink">{p.title}</h3>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
