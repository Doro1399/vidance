"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-8 md:p-10 shadow-soft">
        <p className="text-ink-muted leading-relaxed py-8 text-center">
          Gracias. Este formulario es demostración: en producción aquí se enviaría tu mensaje.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--border-hairline)] bg-cream-50 p-8 md:p-10 shadow-soft"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-cream-100 px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle/60 focus:outline-none focus:ring-2 focus:ring-plum/30 focus:border-plum/40"
            placeholder="Cómo te llamamos"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-cream-100 px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle/60 focus:outline-none focus:ring-2 focus:ring-plum/30 focus:border-plum/40"
            placeholder="tú@correo.com"
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="topic" className="block text-sm font-medium text-ink mb-1.5">
          Tema
        </label>
        <select
          id="topic"
          name="topic"
          className="w-full rounded-xl border border-[var(--border-hairline)] bg-cream-100 px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-plum/30 focus:border-plum/40"
        >
          <option>Primera clase / prueba</option>
          <option>Cambio de nivel</option>
          <option>Grupos y horarios</option>
          <option>Otro</option>
        </select>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="block text-sm font-medium text-ink mb-1.5">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-xl border border-[var(--border-hairline)] bg-cream-100 px-4 py-3 text-sm text-ink placeholder:text-ink-subtle/60 focus:outline-none focus:ring-2 focus:ring-plum/30 focus:border-plum/40 resize-y min-h-[120px]"
          placeholder="Cuéntanos en pocas líneas qué necesitas..."
        />
      </div>
      <div className="mt-8">
        <Button type="submit" className="w-full sm:w-auto justify-center">
          Enviar mensaje
        </Button>
      </div>
      <p className="mt-4 text-xs text-ink-subtle">
        Al enviar aceptas que usemos tus datos solo para responderte. Política de privacidad en
        construcción.
      </p>
    </form>
  );
}
