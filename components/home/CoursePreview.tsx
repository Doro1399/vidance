import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { programs } from "@/data/mock";

const universeLabel: Record<string, string> = {
  ballet: "Ballet",
  latino: "Latino",
  suite: "Suite",
};

export function CoursePreview() {
  const preview = programs.slice(0, 3);

  return (
    <section className="py-20 md:py-28 border-t border-[var(--border-hairline)]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <SectionHeading
            eyebrow="Clases"
            title="Un vistazo a lo que imparte el estudio"
            description="Programas pensados para quien quiere constancia, no solo un fin de semana intenso."
          />
          <Button href="/programs" variant="secondary" className="shrink-0 self-start md:self-auto">
            Ver todos los programas
          </Button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {preview.map((p) => (
            <article
              key={p.id}
              className="group rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-6 md:p-7 shadow-soft hover:shadow-card-hover hover:border-sand/60 transition-all duration-out"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                {universeLabel[p.universe]}
              </p>
              <h3 className="mt-3 font-display text-xl text-ink group-hover:text-plum transition-colors duration-out">
                {p.title}
              </h3>
              <dl className="mt-4 space-y-2 text-sm text-ink-muted">
                <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2">
                  <dt className="text-ink-subtle">Nivel</dt>
                  <dd className="font-medium text-ink text-right">{p.level}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2">
                  <dt className="text-ink-subtle">Duración</dt>
                  <dd className="font-medium text-ink text-right">{p.duration}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-subtle">Frecuencia</dt>
                  <dd className="font-medium text-ink text-right">{p.frequency}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-ink-muted leading-relaxed line-clamp-3">{p.description}</p>
              <Link
                href="/schedule"
                className="mt-5 inline-flex text-sm font-semibold text-ink group-hover:text-plum transition-colors duration-out"
              >
                Ver en horarios →
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
