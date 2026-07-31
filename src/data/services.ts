import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "website-design",
    title: "Diseño Web",
    shortDescription:
      "Diseñamos tu sitio para que se vea profesional, transmita confianza y funcione bien en celular y computadora.",
    description:
      "No usamos plantillas genéricas. Diseñamos cada sitio pensando en tu negocio, tus clientes y lo que quieres lograr. Te mostramos propuestas claras, recogemos tu feedback y refinamos hasta que te guste el resultado.",
    deliverables: [
      "Diseño visual de todas las páginas",
      "Versión adaptada a móvil y desktop",
      "Selección de tipografías y colores",
      "Hasta 2 rondas de revisiones incluidas",
    ],
    approach:
      "Primero entendemos tu negocio y tu estilo. Luego diseñamos en Figma para que veas cómo quedará antes de programar una sola línea.",
  },
  {
    id: "website-development",
    title: "Desarrollo Web",
    shortDescription:
      "Convertimos el diseño en un sitio web funcional, rápido y fácil de mantener.",
    description:
      "Programamos tu sitio con tecnologías modernas para que cargue rápido, se vea bien en cualquier dispositivo y no se rompa con el tiempo. Te entregamos el sitio listo para publicar y te explicamos lo básico para que no dependas de nosotros para todo.",
    deliverables: [
      "Desarrollo completo del sitio",
      "Formulario de contacto funcional",
      "Optimización básica de velocidad",
      "Publicación en tu dominio",
      "Breve guía de uso",
    ],
    approach:
      "Trabajamos con Next.js y React — herramientas actuales que garantizan un sitio rápido y estable. Si tu proyecto es más simple, elegimos la mejor opción sin complicar innecesariamente.",
  },
  {
    id: "performance-optimization",
    title: "Optimización de Rendimiento",
    shortDescription:
      "Si tu sitio carga lento o se siente pesado, lo revisamos y lo dejamos funcionando mejor.",
    description:
      "Un sitio lento pierde visitas. Revisamos imágenes, código y configuración para que tu página cargue más rápido. Ideal si ya tienes un sitio pero sientes que no rinde como debería.",
    deliverables: [
      "Revisión de velocidad de carga",
      "Optimización de imágenes",
      "Mejoras en el código existente",
      "Informe con lo que se corrigió",
    ],
    approach:
      "Hacemos una revisión honesta de qué está fallando y arreglamos lo que tenga sentido para tu caso — sin venderte mejoras que no necesitas.",
  },
  {
    id: "maintenance",
    title: "Mantenimiento y Soporte",
    shortDescription:
      "Actualizaciones, cambios de contenido y soporte cuando lo necesites.",
    description:
      "Después del lanzamiento, tu sitio puede necesitar cambios de texto, nuevas fotos o correcciones. Ofrecemos soporte continuo para que no tengas que preocuparte por lo técnico y te enfoques en tu negocio.",
    deliverables: [
      "Cambios de contenido y textos",
      "Corrección de errores",
      "Actualizaciones de seguridad",
      "Soporte por WhatsApp o email",
    ],
    approach:
      "Acordamos un plan mensual o por horas según lo que necesites. Respondemos rápido y sin burocracia.",
  },
];
