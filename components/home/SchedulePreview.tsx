import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { scheduleSlots } from "@/data/mock";

const universeBadge: Record<string, string> = {
  ballet: "bg-rose/15 text-rose-deep border-rose/25",
  latino: "bg-sand/20 text-ink border-sand/40",
  suite: "bg-plum/10 text-plum-deep border-plum/25",
};

const universeName: Record<string, string> = {
  ballet: "Ballet",
  latino: "Latino",
  suite: "Suite",
};

export function SchedulePreview() {
  const slice = scheduleSlots.slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-cream-200/30 border-t border-[var(--border-hairline)]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <SectionHeading
            eyebrow="Horarios"
            title="Un adelanto de la semana"
            description="Filtra por disciplina y nivel en la vista completa. Aquí solo un extracto para que imagines tu rutina."
          />
          <Button href="/schedule" variant="secondary" className="shrink-0 self-start md:self-auto">
            Abrir calendario
          </Button>
        </div>

        <div className="mt-12 rounded-2xl border border-[var(--border-hairline)] bg-cream-50 shadow-card overflow-hidden">
          <div className="hidden md:grid grid-cols-[1fr_1fr_120px_100px_80px] gap-4 px-6 py-3 bg-cream-200/50 text-xs font-semibold uppercase tracking-wider text-ink-subtle border-b border-[var(--border-hairline)]">
            <span>Clase</span>
            <span>Día y hora</span>
            <span>Nivel</span>
            <span>Sala</span>
            <span className="text-right">Cupos</span>
          </div>
          <ul className="divide-y divide-[var(--border-hairline)]">
            {slice.map((s) => (
              <li
                key={s.id}
                className="px-5 py-5 md:px-6 md:py-4 hover:bg-cream-100/80 transition-colors duration-out"
              >
                <div className="md:grid md:grid-cols-[1fr_1fr_120px_100px_80px] md:gap-4 md:items-center">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex text-[0.65rem] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${universeBadge[s.universe]}`}
                    >
                      {universeName[s.universe]}
                    </span>
                    <span className="font-medium text-ink">{s.title}</span>
                  </div>
                  <p className="mt-2 md:mt-0 text-sm text-ink-muted">
                    {s.day} · {s.start} — {s.end}
                  </p>
                  <p className="mt-1 md:mt-0 text-sm text-ink-muted md:text-ink">{s.level}</p>
                  <p className="text-sm text-ink-subtle">{s.room}</p>
                  <p className="mt-2 md:mt-0 text-sm font-medium text-ink md:text-right">
                    {s.spotsLeft} lugares
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-center md:text-left text-sm text-ink-subtle">
          ¿Lista para elegir tu lugar?{" "}
          <Link href="/schedule" className="text-ink font-medium hover:text-plum underline-offset-4 hover:underline transition-colors">
            Reserva en línea (demo)
          </Link>
        </p>
      </Container>
    </section>
  );
}
