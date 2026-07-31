import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { studioInfo } from "@/data/site";
import { getGlobalJsonLd, getGoogleSiteVerification, SEO_KEYWORDS, SITE_URL } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ember Studio Lima | Diseño y Desarrollo Web en Perú",
    template: "%s | Ember Studio Lima",
  },
  description:
    "Ember Studio Lima — diseño y desarrollo web para negocios en Lima, Perú. Landing pages y sitios web desde $600. Entrega rápida, precios claros.",
  keywords: [...SEO_KEYWORDS],
  authors: [{ name: studioInfo.name, url: SITE_URL }],
  creator: studioInfo.name,
  publisher: studioInfo.name,
  category: "Diseño web",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ember Studio Lima | Diseño y Desarrollo Web en Perú",
    description:
      "Estudio de diseño web en Lima. Sitios web y landing pages para emprendedores y negocios en Perú.",
    url: SITE_URL,
    siteName: "Ember Studio Lima",
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ember Studio Lima | Diseño y Desarrollo Web",
    description:
      "Sitios web profesionales en Lima, Perú. Diseño, desarrollo y mantenimiento.",
  },
  ...(getGoogleSiteVerification() && {
    verification: {
      google: getGoogleSiteVerification(),
    },
  }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es-PE"
      className={`${cormorant.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased" suppressHydrationWarning>
        <JsonLd data={getGlobalJsonLd()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-ink focus:text-ivory focus:text-label"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
