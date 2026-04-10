"use client";

import { useMemo, useState } from "react";
import { programs, type UniverseId } from "@/data/mock";
import { Button } from "@/components/ui/Button";

const filters: { id: UniverseId | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "ballet", label: "Ballet" },
  { id: "latino", label: "Latino" },
  { id: "suite", label: "Suite" },
];

const universeLabel: Record<UniverseId, string> = {
  ballet: "Vidance Ballet",
  latino: "Vidance Latino",
  suite: "Vidance Suite",
};

export function ProgramGrid() {
  const [universe, setUniverse] = useState<UniverseId | "all">("all");

  const filtered = useMemo(
    () => (universe === "all" ? programs : programs.filter((p) => p.universe === universe)),
    [universe],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setUniverse(f.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-out border ${
              universe === f.id
                ? "bg-ink text-cream-50 border-ink shadow-soft"
                : "bg-cream-50 text-ink-muted border-[var(--border-hairline)] hover:border-sand hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-6 md:grid-cols-2">
        {filtered.map((p) => (
          <li
            key={p.id}
            className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-7 md:p-8 shadow-soft hover:shadow-card-hover hover:border-sand/50 transition-all duration-out flex flex-col"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {universeLabel[p.universe]}
            </p>
            <h2 className="mt-3 font-display text-2xl text-ink tracking-tight">{p.title}</h2>
            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <dt className="text-ink-subtle">Nivel</dt>
                <dd className="font-medium text-ink mt-0.5">{p.level}</dd>
              </div>
              <div>
                <dt className="text-ink-subtle">Edad</dt>
                <dd className="font-medium text-ink mt-0.5">{p.age}</dd>
              </div>
              <div>
                <dt className="text-ink-subtle">Duración</dt>
                <dd className="font-medium text-ink mt-0.5">{p.duration}</dd>
              </div>
              <div>
                <dt className="text-ink-subtle">Frecuencia</dt>
                <dd className="font-medium text-ink mt-0.5">{p.frequency}</dd>
              </div>
            </dl>
            <p className="mt-5 text-ink-muted text-sm leading-relaxed flex-1">{p.description}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button href="/schedule" className="flex-1 justify-center sm:flex-none">
                Ver en horario
              </Button>
              <Button href="/schedule" variant="secondary" className="flex-1 justify-center sm:flex-none">
                Reservar (demo)
              </Button>
            </div>
            <p className="mt-4 text-xs text-ink-subtle">
              La reserva en línea es ilustrativa en esta maqueta.
            </p>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="text-ink-muted text-center py-12">
          No hay clases en este filtro por ahora.{" "}
          <button type="button" onClick={() => setUniverse("all")} className="text-ink underline">
            Ver todos
          </button>
        </p>
      ) : null}
    </div>
  );
}
