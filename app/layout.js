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
  // Jamais utilisée au-dessus de la ligne de flottaison : pas de préchargement
  // prioritaire, pour ne pas concurrencer les polices réellement critiques
  // au premier rendu sur mobile.
  preload: false,
});

const arimo = Arimo({
  subsets: ["latin"],
  variable: "--font-arimo",
  display: "swap",
  preload: false,
});

const SITE_URL = "https://tioto-photographe-mariage.fr";
const TITLE = "Photographe mariage Bordeaux, Gironde, Landes & Pays Basque | L'Instant J";
const DESCRIPTION =
  "Photographe de mariage en Gironde (Bordeaux), dans les Landes et au Pays Basque. Des photos naturelles, spontanées et pleines d'émotions. Découvrez mon univers !";
const OG_IMAGE = "/images/photographe-mariage-bordeaux.webp";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "L'Instant J",
    locale: "fr_FR",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1600, height: 1066 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "L'Instant J — Tioto Films",
  description: DESCRIPTION,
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
