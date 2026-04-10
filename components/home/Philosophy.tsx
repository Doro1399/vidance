import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Philosophy() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="rounded-3xl border border-[var(--border-hairline)] bg-gradient-to-br from-cream-50 via-cream-100 to-cream-200/50 shadow-card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-10 md:p-14 lg:p-16">
              <SectionHeading
                eyebrow="Nuestra filosofía"
                title="Disciplina suave, expresión honesta"
                description="La técnica nos da libertad; el respeto nos da tiempo. En Vidance entrenamos con rigor y tratamos al cuerpo con ternura."
              />
              <ul className="mt-10 space-y-5 text-ink-muted">
                {[
                  "Escuchamos límites y proponemos variantes sin menospreciar el objetivo.",
                  "Celebramos el esfuerzo sin espectacularizar el cansancio.",
                  "Cuidamos el lenguaje: claro, alentador, nunca punitivo.",
                ].map((line) => (
                  <li key={line} className="flex gap-3 text-[0.95rem] leading-relaxed">
                    <span className="text-gold font-semibold shrink-0 mt-0.5" aria-hidden>
                      ·
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-[280px] lg:min-h-0 bg-plum-deep/5 border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)]">
              <div className="absolute inset-0 flex items-center justify-center p-10">
                <blockquote className="font-display text-2xl sm:text-3xl text-ink/90 text-center leading-snug max-w-md text-balance">
                  “Bailar bien es saber cuándo contener y cuándo soltar.”
                </blockquote>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-100/90 to-transparent lg:hidden" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
