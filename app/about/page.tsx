import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Historia, visión y pedagogía de Vidance: disciplina, expresión y respeto al cuerpo en Ciudad de México.",
};

export default function AboutPage() {
  return (
    <div className="py-14 md:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
            Nosotros
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-ink tracking-tight text-balance">
            Un estudio donde el cuerpo importa de verdad
          </h1>
          <p className="mt-6 text-lg text-ink-muted leading-relaxed">
            Vidance nació de una necesidad simple: un espacio en la ciudad donde aprender a moverse no
            significara sacrificar el bienestar ni sentirse fuera de lugar. Queríamos un lugar adulto,
            cálido y exigente en el buen sentido.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-8 md:p-10 shadow-soft">
            <SectionHeading
              eyebrow="Visión"
              title="Arte, técnica y vida cotidiana"
              description="Creemos que bailar ordena la mente y fortalece la confianza. No se trata de perfección instantánea, sino de un proceso que se disfruta con guía."
            />
          </div>
          <div className="space-y-6 text-ink-muted leading-relaxed">
            <p>
              Nuestros tres pilares — Ballet, Latino y Suite — conviven bajo una misma ética: explicar el
              porqué, demostrar con claridad y acompañar sin apuro. Las clases tienen inicio, desarrollo y
              cierre; el cuerpo no es un accesorio, es el centro.
            </p>
            <p>
              Trabajamos con familias, profesionistas, estudiantes y quienes retoman el baile después de
              años. Aquí no hay tabú por edad ni por nivel de partida: hay disposición y respeto mutuo.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Pedagogía"
            title="Cómo enseñamos"
            description="Lineamientos que guían cada salón, sin volvernos rígidos ni distantes."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              {
                t: "Lenguaje cuidado",
                d: "Retroalimentación específica, tono profesional y cercano. Nada de gritos ni comparaciones hirientes.",
              },
              {
                t: "Progresión visible",
                d: "Sabras qué estás practicando y para qué sirve. Cada bloque tiene intención.",
              },
              {
                t: "Opciones reales",
                d: "Si algo no encaja en tu cuerpo hoy, proponemos variantes sin menospreciar el reto.",
              },
              {
                t: "Presencia",
                d: "Empezamos puntual, aprovechamos el tiempo y cerramos con calma para que no salgas hecha bolas.",
              },
            ].map((item) => (
              <li
                key={item.t}
                className="rounded-2xl border border-[var(--border-hairline)] bg-cream-100/80 p-6 shadow-soft hover:border-sand/40 transition-colors duration-out"
              >
                <h3 className="font-display text-xl text-ink">{item.t}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{item.d}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-2xl border border-[var(--border-hairline)] bg-gradient-to-br from-cream-50 to-cream-200/40 p-8 md:p-10">
          <p className="text-ink-muted max-w-xl">
            ¿Quieres conocer el espacio antes de inscribirte? Con gusto te recibimos con cita.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Button href="/studios">Ver estudios</Button>
            <Button href="/contact" variant="secondary">
              Agendar visita
            </Button>
          </div>
        </div>

        <p className="mt-10 text-sm text-ink-subtle">
          <Link href="/" className="text-ink hover:text-plum transition-colors underline-offset-4 hover:underline">
            ← Volver al inicio
          </Link>
        </p>
      </Container>
    </div>
  );
}
