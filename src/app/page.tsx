import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesPreviewSection } from "@/components/sections/ServicesPreviewSection";
import { SeoIntroSection } from "@/components/sections/SeoIntroSection";
import { CTASection } from "@/components/sections/CTASection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Ember Studio Lima | Diseño y Desarrollo Web en Perú",
  description:
    "Ember Studio Lima — diseño y desarrollo web para negocios en Lima, Perú. Landing pages desde $600, sitios multipágina y mantenimiento. Precios claros, entrega en 1 a 4 semanas.",
  path: "/",
  keywords: [
    "ember studio lima peru",
    "hacer pagina web lima",
    "pagina web barata lima",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreviewSection />
      <SeoIntroSection />
      <CTASection />
    </>
  );
}
