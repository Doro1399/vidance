import { Container } from "@/components/ui/Container";

export function IntroVidance() {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
              Quiénes somos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink tracking-tight text-balance">
              Vidance no es solo una escuela: es un estudio donde el detalle importa
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-ink-muted text-base sm:text-lg leading-relaxed">
            <p>
              Trabajamos con grupos reducidos para que cada alumna y alumno reciba retroalimentación real,
              no genérica. Creemos en la disciplina como una forma de cuidado — no de presión — y en la
              elegancia como actitud, no como etiqueta vacía.
            </p>
            <p>
              Si buscas un lugar donde sentirte vista, donde el cuerpo se escucha y el avance se construye
              paso a paso, probablemente ya estás en casa.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
