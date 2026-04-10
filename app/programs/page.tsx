import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramGrid } from "@/components/programs/ProgramGrid";

export const metadata: Metadata = {
  title: "Programas",
  description:
    "Ballet, Latino y Suite: niveles, duración y frecuencia de cada programa en Vidance, Ciudad de México.",
};

export default function ProgramsPage() {
  return (
    <div className="py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Programas"
          title="Elige tu camino dentro del estudio"
          description="Cada disciplina tiene su propio ritmo. Filtra por pilar y revisa nivel, duración y frecuencia antes de reservar."
        />
        <div className="mt-4 max-w-2xl">
          <p className="text-sm text-ink-subtle leading-relaxed">
            Si no sabes por dónde empezar, en recepción te orientamos según experiencia previa y objetivos —
            sin compromiso.
          </p>
        </div>
        <div className="mt-12">
          <ProgramGrid />
        </div>
      </Container>
    </div>
  );
}
