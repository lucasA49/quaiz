import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import localFont from "next/font/local";
import { SkipLink } from "@/components/skip-link";
import { site } from "@/config/site";
import "./globals.css";

const texte = Archivo({ variable: "--police-texte", subsets: ["latin"] });

// Archivo Italic figée en largeur 80 % et graisse 850 : 16 Ko au lieu de 102 Ko
// pour la version variable de Google Fonts, qui contient tous les styles.
const titre = localFont({
  variable: "--police-titre",
  src: "../assets/polices/archivo-titre.woff2",
  style: "italic",
  weight: "850",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url ?? "http://localhost:3000"),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
  // Pas d'URL publique configurée = préproduction, on n'indexe pas.
  robots: site.url ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0b0a08" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      // Défilement doux dans une page, mais immédiat quand on change de page
      data-scroll-behavior="smooth"
      className={`${texte.variable} ${titre.variable} antialiased`}
    >
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
