import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "meridian-atelier",
    title: "Meridian Atelier",
    client: "Meridian Atelier",
    category: "Moda de Lujo",
    year: "2025",
    tagline: "Redefiniendo el retail de lujo para la era digital",
    description:
      "Un flagship digital completo para una casa de moda de lujo emergente, traduciendo la elegancia táctil de su atelier en una experiencia online inmersiva.",
    challenge:
      "Meridian Atelier necesitaba establecer credibilidad digital junto a casas de lujo consolidadas. Su sitio existente se sentía genérico — incapaz de transmitir la artesanía y exclusividad que definían su presencia física. Necesitaban una plataforma tan cuidada como entrar en su showroom de Milán.",
    solution:
      "Desarrollamos un lenguaje de diseño editorial y contenido, inspirado en lookbooks de alta moda. Fotografía a sangre, espacio en blanco generoso y un configurador de producto personalizado crearon una experiencia que recompensa la exploración. El sitio carga en menos de 1,2 segundos a pesar del contenido visual rico, y el checkout fue rediseñado para sentirse como un servicio de concierge.",
    outcome:
      "Meridian Atelier se lanzó con reconocimiento inmediato de la industria. La experiencia digital ahora sirve como su principal punto de contacto de marca, impulsando ventas directas e inquiries mayoristas de compradores internacionales.",
    metrics: [
      { label: "Aumento de conversión", value: "+187%" },
      { label: "Valor medio del pedido", value: "+64%" },
      { label: "Tiempo de carga", value: "1,1s" },
      { label: "Ingresos móviles", value: "58%" },
    ],
    services: ["Diseño Web", "Desarrollo", "Ecommerce"],
    color: "#1C1917",
    featured: true,
  },
  {
    slug: "vault-financial",
    title: "Vault Financial",
    client: "Vault Financial Group",
    category: "Servicios Financieros",
    year: "2024",
    tagline: "Confianza, traducida a forma digital",
    description:
      "Una plataforma web sofisticada para una firma boutique de gestión patrimonial que atiende a personas de alto patrimonio en tres continentes.",
    challenge:
      "Vault Financial operaba sobre reputación y referidos, pero su sitio web desactualizado minaba el posicionamiento premium que habían construido durante décadas. Los prospectos juzgaban su competencia por su presencia digital — y la encontraban deficiente.",
    solution:
      "Creamos una plataforma que comunica estabilidad y sofisticación sin frialdad corporativa. Visualizaciones de datos personalizadas, un portal de clientes seguro y arquitectura de contenido diseñada para thought leadership posicionaron a Vault como la opción moderna para inversores exigentes.",
    outcome:
      "Las inquiries de leads cualificados aumentaron significativamente en el primer trimestre. La firma ahora usa la plataforma como hub central para comunicación con clientes e insights de mercado.",
    metrics: [
      { label: "Leads cualificados", value: "+240%" },
      { label: "Tiempo en sitio", value: "4,2 min" },
      { label: "Adopción portal clientes", value: "89%" },
      { label: "Reducción rebote", value: "-52%" },
    ],
    services: ["Diseño Web", "Desarrollo", "Branding"],
    color: "#0F172A",
    featured: true,
  },
  {
    slug: "forme-wellness",
    title: "Forme Wellness",
    client: "Forme Wellness Co.",
    category: "Salud y Bienestar",
    year: "2025",
    tagline: "Un santuario en forma digital",
    description:
      "Una plataforma de ecommerce y contenido para una marca premium de bienestar que combina productos físicos con experiencias de membresía digital.",
    challenge:
      "Forme Wellness crecía rápidamente a través de redes sociales pero carecía de un destino digital propio. Su presencia online dispersa dificultaba construir relaciones duraderas con clientes y comunicar la profundidad de su filosofía de bienestar.",
    solution:
      "Diseñamos una plataforma integrada que combina contenido editorial, comercio de productos y funciones de membresía. El lenguaje visual se inspira en estéticas de spa y materiales naturales — creando calma en una categoría saturada de marketing agresivo.",
    outcome:
      "Forme lanzó su programa de membresía a través de la nueva plataforma, logrando fuertes tasas de retención. La sección editorial impulsa tráfico orgánico y posiciona la marca como autoridad en bienestar.",
    metrics: [
      { label: "Registros membresía", value: "2.400+" },
      { label: "Tráfico orgánico", value: "+310%" },
      { label: "Captación email", value: "12,4%" },
      { label: "Clientes recurrentes", value: "47%" },
    ],
    services: ["Diseño Web", "Ecommerce", "Desarrollo"],
    color: "#2D3A2E",
    featured: true,
  },
  {
    slug: "architect-collective",
    title: "Architect Collective",
    client: "Architect Collective",
    category: "Arquitectura",
    year: "2024",
    tagline: "El espacio, renderizado con intención",
    description:
      "Una plataforma portfolio para un estudio de arquitectura premiado, diseñada para que su trabajo hable con mínima interferencia.",
    challenge:
      "El sitio anterior del estudio competía con sus proyectos por atención — navegación pesada, vídeos en autoplay y layouts abarrotados distraían de la arquitectura misma. Necesitaban una plataforma tan refinada como los espacios que diseñan.",
    solution:
      "Construimos una experiencia gallery-first con ritmo cuidado. Los proyectos se despliegan mediante narrativas guiadas por scroll, con fotografía presentada a resolución completa. Un CMS personalizado permite al equipo publicar nuevo trabajo sin comprometer el sistema de diseño.",
    outcome:
      "El nuevo sitio se ha convertido en su principal herramienta de captación. Las inquiries de proyectos de promotores y clientes privados aumentaron, y el estudio recibió reconocimiento en dos publicaciones de diseño.",
    metrics: [
      { label: "Inquiries de proyectos", value: "+156%" },
      { label: "Premios conseguidos", value: "3" },
      { label: "Tiempo publicación CMS", value: "< 5 min" },
      { label: "Puntuación Lighthouse", value: "98" },
    ],
    services: ["Diseño Web", "Desarrollo"],
    color: "#3D3D3D",
    featured: true,
  },
  {
    slug: "noir-coffee",
    title: "Noir Coffee Roasters",
    client: "Noir Coffee",
    category: "Alimentación y Bebidas",
    year: "2024",
    tagline: "Artesanía, del grano al navegador",
    description:
      "Una experiencia ecommerce centrada en suscripción para un tostador de café specialty con culto entre consumidores conscientes del diseño.",
    challenge:
      "Noir Coffee había superado su tema de Shopify. La gestión de suscripciones era torpe, la historia de marca estaba enterrada, y la conversión móvil rezagaba significativamente al desktop — a pesar de que la mayoría del tráfico venía de Instagram.",
    solution:
      "Reconstruimos su tienda digital con enfoque mobile-first. Los flujos de suscripción se simplificaron a tres toques. La narrativa de marca se tejió a lo largo del recorrido de compra, y la fotografía de producto fue dirigida artísticamente para consistencia en todo el catálogo.",
    outcome:
      "La retención de suscripciones mejoró drásticamente. La conversión móvil ahora iguala al desktop, y la experiencia digital de la marca coincide con la calidad de su producto.",
    metrics: [
      { label: "Retención suscripciones", value: "+73%" },
      { label: "Conversión móvil", value: "+142%" },
      { label: "Abandono de carrito", value: "-38%" },
      { label: "Ingresos recurrentes", value: "+95%" },
    ],
    services: ["Ecommerce", "Desarrollo", "Optimización de conversión"],
    color: "#1A1209",
  },
  {
    slug: "lumen-ventures",
    title: "Lumen Ventures",
    client: "Lumen Ventures",
    category: "Capital Riesgo",
    year: "2025",
    tagline: "Claridad en la complejidad",
    description:
      "Una presencia digital para un fondo de venture capital en fase inicial enfocado en tecnología climática e innovación sostenible.",
    challenge:
      "Lumen Ventures lanzaba su primer fondo y necesitaba una presencia web que estableciera credibilidad tanto con founders que buscaban inversión como con limited partners evaluando el fondo. El sitio debía comunicar visión sin prometer de más.",
    solution:
      "Creamos una plataforma que equilibra gravitas institucional con diseño visionario. Showcases de portfolio companies, perfiles del equipo y una sección de thought leadership cuentan una historia cohesiva sobre la tesis y track record del fondo.",
    outcome:
      "El sitio apoyó un primer cierre exitoso. Lumen ahora recibe deal flow entrante de founders que los descubrieron a través del contenido y showcases de portfolio de la plataforma.",
    metrics: [
      { label: "Primer cierre del fondo", value: "42M $" },
      { label: "Deal flow entrante", value: "+180%" },
      { label: "Engagement LPs", value: "76%" },
      { label: "Menciones en medios", value: "12" },
    ],
    services: ["Diseño Web", "Desarrollo", "Branding"],
    color: "#0C1A1A",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
