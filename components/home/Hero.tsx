import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-rose/15 via-cream-200 to-transparent blur-3xl opacity-90" />
        <div className="absolute top-1/2 -left-24 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-sand/20 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(100%,56rem)] h-px bg-gradient-to-r from-transparent via-[var(--border-hairline)] to-transparent" />
      </div>

      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-5 opacity-0 animate-fade-up [animation-delay:60ms]">
            Ciudad de México
          </p>
          <h1 className="font-display text-[2.35rem] sm:text-5xl md:text-[3.35rem] lg:text-[3.65rem] font-medium text-ink leading-[1.08] tracking-tight text-balance opacity-0 animate-fade-up [animation-delay:120ms]">
            Movimiento con intención, formación con calma
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-ink-muted leading-relaxed max-w-2xl opacity-0 animate-fade-up [animation-delay:200ms]">
            Vidance reúne tres universos — Ballet, Latino y Suite — bajo una misma idea: enseñar con rigor,
            respetar el cuerpo y abrir espacio para que cada persona crezca a su ritmo.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 opacity-0 animate-fade-up [animation-delay:280ms]">
            <Button href="/schedule">Ver horarios</Button>
            <Button href="/programs" variant="secondary">
              Explorar programas
            </Button>
          </div>
          <p className="mt-8 text-sm text-ink-subtle opacity-0 animate-fade-up [animation-delay:340ms]">
            Clases para adolescentes y adultos · Grupos contenidos · Ambiente cuidado
          </p>
        </div>

        <div className="mt-16 md:mt-20 grid sm:grid-cols-3 gap-4 md:gap-6 opacity-0 animate-fade-up [animation-delay:400ms]">
          {[
            { n: "3", t: "universos", d: "Una identidad, tres formas de moverte." },
            { n: "75–90", t: "min por clase", d: "Tiempos pensados para calentar, trabajar y cerrar bien." },
            { n: "CDMX", t: "Roma Norte", d: "Estudio boutique, fácil de llegar." },
          ].map((item) => (
            <div
              key={item.t}
              className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50/80 px-5 py-5 shadow-soft hover:shadow-card hover:border-sand/50 transition-all duration-out"
            >
              <p className="font-display text-2xl text-ink">{item.n}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-gold mt-1">{item.t}</p>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">{item.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center sm:text-left">
          <Link
            href="/about"
            className="text-sm font-medium text-ink-muted hover:text-plum border-b border-ink-muted/20 hover:border-plum/40 transition-all duration-out inline-block pb-0.5"
          >
            Conoce nuestra filosofía →
          </Link>
        </div>
      </Container>
    </section>
  );
}
