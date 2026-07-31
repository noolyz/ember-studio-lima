"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { studioInfo } from "@/data/site";

const budgetOptions = [
  "Starter — $600",
  "Profesional — $1,000",
  "Completo — $1,800",
  "Proyecto a medida",
  "Aún no lo sé",
];

const projectTypes = [
  "Sitio web nuevo",
  "Rediseño web",
  "Landing page",
  "Mantenimiento",
  "Otro",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          projectType: data.get("projectType"),
          budget: data.get("budget"),
          message: data.get("message"),
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error ?? "Error al enviar");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `No se pudo enviar. Escríbenos a ${studioInfo.email}`,
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="border border-graphite/20 p-10 md:p-14 text-center"
      >
        <h3 className="font-display text-display-md text-ink mb-4">
          Mensaje enviado
        </h3>
        <p className="text-body text-stone max-w-md mx-auto">
          Recibimos tu consulta. Te respondemos en 1 a 2 días hábiles.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <p className="text-body text-stone border border-graphite/20 p-4 bg-cream">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FormField label="Nombre" id="name" required>
          <input
            type="text"
            id="name"
            name="name"
            required
            className={inputClass}
            placeholder="Tu nombre"
          />
        </FormField>
        <FormField label="Email" id="email" required>
          <input
            type="email"
            id="email"
            name="email"
            required
            className={inputClass}
            placeholder="tu@empresa.com"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FormField label="Empresa" id="company">
          <input
            type="text"
            id="company"
            name="company"
            className={inputClass}
            placeholder="Nombre de tu negocio (opcional)"
          />
        </FormField>
        <FormField label="Tipo de proyecto" id="projectType" required>
          <select id="projectType" name="projectType" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Selecciona un tipo
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField label="Presupuesto aproximado" id="budget">
        <select id="budget" name="budget" className={inputClass} defaultValue="">
          <option value="" disabled>
            Selecciona un rango
          </option>
          {budgetOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Cuéntanos sobre tu proyecto" id="message" required>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={cn(inputClass, "resize-none")}
          placeholder="Qué tipo de negocio tienes, qué necesitas y para cuándo..."
        />
      </FormField>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center px-10 py-4 bg-ink text-ivory text-label transition-all duration-500 hover:bg-charcoal disabled:opacity-60"
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        {loading ? "Enviando..." : "Enviar consulta"}
      </button>
    </form>
  );
}

function FormField({
  label,
  id,
  children,
  required,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-label text-stone block mb-3">
        {label}
        {required && <span className="text-ember ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full bg-transparent border-b border-graphite/25 py-3 text-body text-ink placeholder:text-sand focus:outline-none focus:border-ink transition-colors duration-300";
