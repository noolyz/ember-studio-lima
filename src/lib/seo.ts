import type { Metadata } from "next";
import { studioInfo } from "@/data/site";

/** URL canónica del sitio — actualizar en Vercel si cambia el dominio */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://emberstudiolima.vercel.app";

export const SEO_KEYWORDS = [
  "Ember Studio",
  "Ember Studio Lima",
  "ember studio lima",
  "diseño web Lima",
  "desarrollo web Lima",
  "páginas web Lima",
  "crear página web Lima",
  "sitio web para negocios Lima",
  "landing page Lima",
  "diseño web Perú",
  "desarrollo web Perú",
  "agencia web Lima",
  "estudio web Lima",
  "páginas web económicas Lima",
  "diseño web para emprendedores Lima",
] as const;

export function getGoogleSiteVerification(): string | undefined {
  const raw = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  if (!raw) return undefined;

  // Si pegaron el <meta> completo, extraer solo el valor de content=""
  const fromMetaTag = raw.match(/content=["']([^"']+)["']/i);
  if (fromMetaTag?.[1]) return fromMetaTag[1].trim();

  // Si ya es solo el código de verificación
  return raw.replace(/[<>"'/]/g, "").trim() || undefined;
}

export function absoluteUrl(path = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = path === "/" ? title : `${title} | Ember Studio Lima`;

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    keywords: [...SEO_KEYWORDS, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: `${studioInfo.name} Lima`,
      locale: "es_PE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Schema global: negocio local + sitio web */
export function getGlobalJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: studioInfo.name,
      alternateName: ["Ember Studio Lima", "Ember Studio Perú"],
      url: SITE_URL,
      email: studioInfo.email,
      description:
        "Ember Studio es un estudio de diseño y desarrollo web en Lima, Perú. Creamos sitios web, landing pages y páginas para negocios con precios claros y entrega rápida.",
      image: `${SITE_URL}/icon.svg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressRegion: "Lima",
        addressCountry: "PE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -12.0464,
        longitude: -77.0428,
      },
      areaServed: [
        { "@type": "City", name: "Lima" },
        { "@type": "AdministrativeArea", name: "Lima Metropolitana" },
        { "@type": "Country", name: "Perú" },
      ],
      priceRange: "$600 - $1,800",
      knowsLanguage: ["es"],
      serviceType: [
        "Diseño web",
        "Desarrollo web",
        "Landing pages",
        "Mantenimiento web",
        "Optimización de rendimiento",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${studioInfo.name} Lima`,
      description:
        "Sitios web profesionales en Lima, Perú. Diseño, desarrollo y mantenimiento para emprendedores y negocios.",
      inLanguage: "es-PE",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];
}

export function getFaqJsonLd(
  items: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getServiceListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servicios de Ember Studio Lima",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Service",
          name: "Diseño Web",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "Lima, Perú",
          description: "Diseño web profesional para negocios en Lima.",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Service",
          name: "Desarrollo Web",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "Lima, Perú",
          description: "Desarrollo de sitios web rápidos y responsive.",
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Service",
          name: "Optimización de Rendimiento",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "Lima, Perú",
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "Service",
          name: "Mantenimiento y Soporte Web",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "Lima, Perú",
        },
      },
    ],
  };
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
