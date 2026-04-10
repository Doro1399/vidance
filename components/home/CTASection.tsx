import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="py-20 md:py-24">
      <Container>
        <div className="relative rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-plum-deep text-cream-100 px-8 py-14 md:px-16 md:py-16 shadow-card">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            aria-hidden
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-rose/30 blur-3xl" />
          </div>
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-balance">
              Da el siguiente paso con calma
            </h2>
            <p className="mt-5 text-cream-200/90 leading-relaxed text-base sm:text-lg">
              Agenda una clase de prueba o revisa el calendario. Si no estás segura de tu nivel,
              en recepción te orientamos sin compromiso.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Button href="/schedule" className="!bg-cream-50 !text-ink hover:!bg-white">
                Reservar lugar
              </Button>
              <Button href="/contact" variant="secondary" className="!border-cream-200/30 !text-cream-50 !bg-transparent hover:!bg-white/10">
                Escribirnos
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
