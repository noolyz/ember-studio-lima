import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ember Studio Lima",
    short_name: "Ember Studio",
    description:
      "Diseño y desarrollo web en Lima, Perú. Sitios web para emprendedores y negocios.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f5",
    theme_color: "#0a0a0a",
    lang: "es-PE",
  };
}
