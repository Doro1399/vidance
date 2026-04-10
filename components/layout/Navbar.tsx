"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/programs", label: "Programas" },
  { href: "/schedule", label: "Horarios" },
  { href: "/about", label: "Nosotros" },
  { href: "/studios", label: "Estudios" },
  { href: "/contact", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-cream-100/85 backdrop-blur-md">
      <Container className="flex h-[4.25rem] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-2xl tracking-tight text-ink hover:text-plum transition-colors duration-out"
        >
          Vidance
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors duration-out relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-out hover:after:w-full"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/schedule" variant="secondary" className="!px-5 !py-2 text-xs uppercase tracking-wider">
            Reservar clase
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 rounded-lg text-ink hover:bg-cream-200/80 transition-colors"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menú</span>
          <div className="flex flex-col gap-1.5 w-6">
            <span
              className={`h-0.5 bg-ink rounded-full transition-transform duration-out ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 bg-ink rounded-full transition-opacity duration-out ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 bg-ink rounded-full transition-transform duration-out ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </Container>

      <div
        className={`md:hidden overflow-hidden border-t border-[var(--border-hairline)] bg-cream-100 transition-[max-height] duration-out ease-out ${
          open ? "max-h-[24rem]" : "max-h-0 border-t-0"
        }`}
      >
        <Container className="py-6 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium text-ink border-b border-[var(--border-hairline)] last:border-0 hover:text-plum transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-4">
            <Button href="/schedule" className="w-full justify-center">
              Reservar clase
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
