import { Anton, Work_Sans, JetBrains_Mono, Arimo } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const arimo = Arimo({
  subsets: ["latin"],
  variable: "--font-arimo",
  display: "swap",
});

const SITE_URL = "https://tioto-photographe-mariage.fr";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Photographe mariage Bordeaux, Gironde, Landes & Pays Basque | L'Instant J",
  description:
    "Photographe de mariage en Gironde (Bordeaux), dans les Landes et au Pays Basque. Des photos naturelles, spontanées et pleines d'émotions. Découvrez mon univers !",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Photographe mariage Bordeaux, Gironde, Landes & Pays Basque | L'Instant J",
    description:
      "Photographe de mariage en Gironde (Bordeaux), dans les Landes et au Pays Basque. Des photos naturelles, spontanées et pleines d'émotions.",
    url: SITE_URL,
    siteName: "L'Instant J",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/images/photographe-mariage-bordeaux.jpg", width: 1600, height: 1066 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photographe mariage Bordeaux, Gironde, Landes & Pays Basque | L'Instant J",
    description:
      "Photographe de mariage en Gironde (Bordeaux), dans les Landes et au Pays Basque.",
    images: ["/images/photographe-mariage-bordeaux.jpg"],
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "L'Instant J — Tioto Films",
  description:
    "Photographe de mariage en Gironde (Bordeaux), dans les Landes et au Pays Basque. Reportage vivant, spontané et plein d'émotions.",
  url: SITE_URL,
  email: "contact@tioto.fr",
  telephone: "+33783873625",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Gironde" },
    { "@type": "City", name: "Bordeaux" },
    { "@type": "AdministrativeArea", name: "Landes" },
    { "@type": "AdministrativeArea", name: "Pays Basque" },
  ],
  address: {
    "@type": "PostalAddress",
    addressRegion: "Nouvelle-Aquitaine",
    addressCountry: "FR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
        />
      </head>
      <body className={`${anton.variable} ${workSans.variable} ${mono.variable} ${arimo.variable}`}>
        {children}
      </body>
    </html>
  );
}
