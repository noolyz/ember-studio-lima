import Link from "next/link";
import { navLinks, studioInfo } from "@/data/site";
import { Container } from "./Container";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory grain">
      <Container className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-3xl font-light tracking-tight inline-block mb-6"
            >
              Ember Studio
            </Link>
            <p className="text-sand text-body max-w-sm mb-8">
              {studioInfo.tagline}. Desde {studioInfo.location.split(",")[0]}, atendiendo clientes en todo el Perú.
            </p>
            <a
              href={`mailto:${studioInfo.email}`}
              className="text-label text-ember link-underline"
            >
              {studioInfo.email}
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-label text-stone mb-6">Navegación</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body text-sand hover:text-ivory transition-colors duration-300 link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-label text-stone mb-6">Contacto</p>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/contact"
                  className="text-body text-sand hover:text-ivory transition-colors duration-300 link-underline"
                >
                  Formulario de contacto
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${studioInfo.email}`}
                  className="text-body text-sand hover:text-ivory transition-colors duration-300 link-underline break-all"
                >
                  {studioInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-graphite/40 flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-caption text-stone" suppressHydrationWarning>
            &copy; {year} {studioInfo.name}. Todos los derechos reservados.
          </p>
          <p className="text-caption text-stone">
            Ember Studio Lima · Desde {studioInfo.founded}
          </p>
        </div>
      </Container>
    </footer>
  );
}
