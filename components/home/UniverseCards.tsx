import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { universes } from "@/data/mock";

export function UniverseCards() {
  return (
    <section className="py-20 md:py-28 bg-cream-50 border-y border-[var(--border-hairline)]">
      <Container>
        <SectionHeading
          eyebrow="Tres pilares"
          title="Una casa, tres lenguajes"
          description="Cada pilar tiene su propia alma, pero comparte la misma promesa: acompañarte con claridad, estética cuidada y pedagogía honesta."
        />

        <div className="mt-14 grid gap-6 lg:gap-8 lg:grid-cols-3">
          {universes.map((u, i) => (
            <article
              key={u.id}
              className={`group relative flex flex-col rounded-2xl border ${u.border} bg-cream-100 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-out`}
            >
              <div
                className={`h-36 bg-gradient-to-br ${u.accent} shrink-0 relative`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.35),transparent_55%)]" />
                <span className="absolute bottom-4 left-6 font-display text-4xl text-ink/10 group-hover:text-ink/[0.14] transition-colors duration-out">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-7 md:p-8 flex flex-col flex-1">
                <h3 className="font-display text-2xl md:text-[1.65rem] text-ink tracking-tight">
                  {u.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-gold">{u.tagline}</p>
                <p className="mt-4 text-ink-muted leading-relaxed flex-1 text-[0.95rem]">
                  {u.description}
                </p>
                <Link
                  href="/programs"
                  className="mt-8 inline-flex items-center text-sm font-semibold text-ink group-hover:text-plum transition-colors duration-out"
                >
                  Ver clases en este pilar
                  <span className="ml-2 transition-transform duration-out group-hover:translate-x-1" aria-hidden>
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
