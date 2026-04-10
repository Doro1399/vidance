"use client";

import { useMemo, useState } from "react";
import { scheduleSlots, type UniverseId } from "@/data/mock";
import { Button } from "@/components/ui/Button";

const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"] as const;

const universeOptions: { id: UniverseId | "all"; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "ballet", label: "Ballet" },
  { id: "latino", label: "Latino" },
  { id: "suite", label: "Suite" },
];

const levels = ["Todos", "Principiante", "Intermedio", "Multinivel"] as const;

const universeBadge: Record<string, string> = {
  ballet: "bg-rose/15 text-rose-deep border-rose/25",
  latino: "bg-sand/25 text-ink border-sand/50",
  suite: "bg-plum/12 text-plum-deep border-plum/30",
};

const universeName: Record<string, string> = {
  ballet: "Ballet",
  latino: "Latino",
  suite: "Suite",
};

export function ScheduleBoard() {
  const [universe, setUniverse] = useState<UniverseId | "all">("all");
  const [day, setDay] = useState<(typeof days)[number] | "all">("all");
  const [level, setLevel] = useState<(typeof levels)[number]>("Todos");

  const filtered = useMemo(() => {
    return scheduleSlots.filter((s) => {
      if (universe !== "all" && s.universe !== universe) return false;
      if (day !== "all" && s.day !== day) return false;
      if (level !== "Todos" && s.level !== level) return false;
      return true;
    });
  }, [universe, day, level]);

  const byDay = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const d of days) {
      map.set(d, filtered.filter((s) => s.day === d));
    }
    return map;
  }, [filtered]);

  return (
    <div>
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-6 md:p-8 shadow-soft mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-4">
          Filtros
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Disciplina</label>
            <div className="flex flex-wrap gap-2">
              {universeOptions.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setUniverse(o.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-out border ${
                    universe === o.id
                      ? "bg-ink text-cream-50 border-ink"
                      : "bg-cream-100 text-ink-muted border-[var(--border-hairline)] hover:border-sand"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Día</label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDay("all")}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-out border ${
                  day === "all"
                    ? "bg-ink text-cream-50 border-ink"
                    : "bg-cream-100 text-ink-muted border-[var(--border-hairline)] hover:border-sand"
                }`}
              >
                Toda la semana
              </button>
              {days.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDay(d)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-out border ${
                    day === d
                      ? "bg-ink text-cream-50 border-ink"
                      : "bg-cream-100 text-ink-muted border-[var(--border-hairline)] hover:border-sand"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="level-select" className="block text-sm font-medium text-ink mb-2">
              Nivel
            </label>
            <select
              id="level-select"
              value={level}
              onChange={(e) => setLevel(e.target.value as (typeof levels)[number])}
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-cream-100 px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-plum/30 focus:border-plum/40 transition-shadow"
            >
              {levels.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="hidden lg:block overflow-x-auto rounded-2xl border border-[var(--border-hairline)] bg-cream-50 shadow-card">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="bg-cream-200/50 text-left text-xs font-semibold uppercase tracking-wider text-ink-subtle border-b border-[var(--border-hairline)]">
              <th className="px-4 py-3 w-[28%]">Clase</th>
              <th className="px-4 py-3">Horario</th>
              <th className="px-4 py-3">Nivel</th>
              <th className="px-4 py-3">Sala</th>
              <th className="px-4 py-3 text-right">Cupos</th>
              <th className="px-4 py-3 text-right w-[140px]">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-cream-100/90 transition-colors">
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex text-[0.65rem] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border mr-2 align-middle ${universeBadge[s.universe]}`}
                  >
                    {universeName[s.universe]}
                  </span>
                  <span className="font-medium text-ink">{s.title}</span>
                </td>
                <td className="px-4 py-4 text-ink-muted whitespace-nowrap">
                  {s.day} {s.start} — {s.end}
                </td>
                <td className="px-4 py-4 text-ink-muted">{s.level}</td>
                <td className="px-4 py-4 text-ink-subtle">{s.room}</td>
                <td className="px-4 py-4 text-right font-medium text-ink">{s.spotsLeft}</td>
                <td className="px-4 py-4 text-right">
                  <Button
                    type="button"
                    variant="secondary"
                    className="!px-4 !py-1.5 !text-xs"
                    onClick={() => alert("Reserva demo: aquí se conectará el sistema de booking.")}
                  >
                    Reservar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden space-y-8">
        {days.map((d) => {
          const list = byDay.get(d) ?? [];
          if (list.length === 0) return null;
          return (
            <div key={d}>
              <h3 className="font-display text-lg text-ink mb-3 border-b border-[var(--border-hairline)] pb-2">
                {d}
              </h3>
              <ul className="space-y-3">
                {list.map((s) => (
                  <li
                    key={s.id}
                    className="rounded-xl border border-[var(--border-hairline)] bg-cream-50 p-4 shadow-soft"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`text-[0.65rem] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${universeBadge[s.universe]}`}
                      >
                        {universeName[s.universe]}
                      </span>
                      <span className="font-medium text-ink">{s.title}</span>
                    </div>
                    <p className="text-sm text-ink-muted">
                      {s.start} — {s.end} · {s.level} · {s.room}
                    </p>
                    <p className="text-sm mt-1 text-ink">{s.spotsLeft} lugares</p>
                    <Button
                      type="button"
                      variant="secondary"
                      className="mt-4 w-full justify-center !text-xs"
                      onClick={() => alert("Reserva demo: aquí se conectará el sistema de booking.")}
                    >
                      Reservar (demo)
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-ink-muted py-16 rounded-2xl border border-dashed border-[var(--border-hairline)] bg-cream-50/50">
          No hay clases con estos filtros. Prueba otro día o cambia disciplina.
        </p>
      ) : null}

      <p className="mt-10 text-sm text-ink-subtle text-center lg:text-left">
        Vista ilustrativa. Los horarios definitivos y la disponibilidad real se confirmarán al integrar el
        sistema de reservas.
      </p>
    </div>
  );
}
