import type { PricingTier } from "@/types";

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$600",
    deliveryTime: "Entrega en máximo 1 semana",
    description:
      "Para negocios que necesitan estar online ya. Una landing page clara con lo esencial: quién eres, qué ofreces y cómo contactarte.",
    features: [
      "1 landing page (página única con secciones)",
      "Diseño responsive para móvil y desktop",
      "Formulario de contacto o botón de WhatsApp",
      "SEO básico (título, descripción, favicon)",
      "Enlaces a redes sociales",
      "1 ronda de revisiones incluida",
      "Te ayudamos a publicarlo",
    ],
    cta: "Elegir Starter",
  },
  {
    name: "Profesional",
    price: "$1,000",
    deliveryTime: "Entrega en máximo 2 semanas",
    description:
      "El más pedido. Un sitio de varias páginas con estructura clara — ideal para negocios que quieren dar más información y generar confianza.",
    features: [
      "Hasta 5 páginas (Inicio, Nosotros, Servicios, Contacto + 1 extra)",
      "Diseño responsive personalizado",
      "Formulario de contacto funcional",
      "SEO básico optimizado",
      "Integración con Google Maps",
      "2 rondas de revisiones incluidas",
    ],
    highlighted: true,
    cta: "Elegir Profesional",
  },
  {
    name: "Completo",
    price: "$1,800",
    deliveryTime: "Entrega en 2 a 4 semanas",
    description:
      "Para proyectos más grandes. Más páginas, más detalle y más tiempo de soporte después del lanzamiento.",
    features: [
      "Páginas ilimitadas",
      "Diseño a medida",
      "Sección de blog o portafolio",
      "SEO optimizado",
      "Google Analytics configurado",
      "Formularios y WhatsApp",
      "3 rondas de revisiones incluidas",
      "15 días de soporte post-lanzamiento",
    ],
    cta: "Elegir Completo",
  },
];

export const customProjectNote =
  "¿Tu proyecto no encaja en ningún paquete? Escríbenos y vemos juntos qué necesitas — mantenimiento mensual, rediseño parcial o algo distinto.";
