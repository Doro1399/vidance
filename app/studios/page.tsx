import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { studios } from "@/data/mock";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Estudios",
  description:
    "Salas Vidance en Ciudad de México: ambiente boutique, pisos técnicos y espacios para cada disciplina.",
};

export default function StudiosPage() {
  return (
    <div className="py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Espacio"
          title="Tres salas, una misma calma"
          description="Diseñamos cada rincón para que respires al entrar: luz contenida, materiales de calidad y acústica pensada para escuchar bien la música y la voz del maestro."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {studios.map((s, i) => (
            <article
              key={s.id}
              className="group rounded-2xl border border-[var(--border-hairline)] bg-cream-50 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-out"
            >
              <div className="h-44 bg-gradient-to-br from-cream-200 via-sand/25 to-plum/10 relative">
                <span className="absolute top-5 left-6 font-display text-5xl text-ink/[0.07] group-hover:text-ink/[0.1] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-7">
                <h2 className="font-display text-xl text-ink">{s.name}</h2>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">{s.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-[var(--border-hairline)] bg-cream-200/40 p-8 md:p-10">
          <h3 className="font-display text-2xl text-ink">Experiencia de estudio</h3>
          <p className="mt-4 text-ink-muted leading-relaxed max-w-2xl">
            Vestidores limpios, agua filtrada y una recepción que conoce los programas. No somos un
            antro enorme: preferimos cupos controlados para que cada clase se sienta íntegra.
          </p>
          <div className="mt-8">
            <Button href="/contact">Pedir información</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
