import { Anton, Work_Sans, JetBrains_Mono, Arimo } from "next/font/google";
import CookieConsent from "./components/CookieConsent";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-6WHBVZP38S";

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
const TITLE = "Photographe mariage Bordeaux & Gironde | Tioto Photographe";
const DESCRIPTION =
  "Photographe de mariage à Bordeaux et en Gironde, je capture vos émotions avec des photos naturelles et spontanées. Découvrez mon approche et mes prestations.";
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
    siteName: "Tioto Films",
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

const AREA_SERVED = [
  { "@type": "AdministrativeArea", name: "Gironde" },
  { "@type": "AdministrativeArea", name: "Landes" },
  { "@type": "Place", name: "Pays Basque" },
];

const BORDEAUX_GIRONDE_AREA_SERVED = [
  { "@type": "AdministrativeArea", name: "Gironde" },
  { "@type": "City", name: "Bordeaux" },
];

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Tioto Films",
      url: `${SITE_URL}/`,
      description:
        "Photographe professionnel spécialisé dans les reportages de mariage naturels, spontanés et authentiques à Bordeaux, en Gironde, dans les Landes et au Pays Basque.",
      telephone: "+33783873625",
      email: "contact@tioto.fr",
      taxID: "845069756",
      address: {
        "@type": "PostalAddress",
        streetAddress: "40 Bis Avenue Oihan Alde",
        postalCode: "64500",
        addressLocality: "Ciboure",
        addressCountry: "FR",
      },
      areaServed: AREA_SERVED,
      founder: { "@id": `${SITE_URL}/#thomas` },
      makesOffer: { "@id": `${SITE_URL}/#service-photographie-mariage` },
      sameAs: ["https://www.instagram.com/tioto_films/"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#thomas`,
      name: "Thomas Poyau",
      jobTitle: "Photographe de mariage",
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-photographie-mariage`,
      name: "Photographie de mariage à Bordeaux et en Gironde",
      serviceType: "Photographie de mariage",
      description:
        "Reportage photographique de mariage à Bordeaux et en Gironde : préparatifs, cérémonie, photos de couple, portraits de famille, cocktail et soirée. Une approche naturelle et spontanée pour immortaliser les émotions et les moments importants de votre journée.",
      url: `${SITE_URL}/`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: BORDEAUX_GIRONDE_AREA_SERVED,
    },
  ],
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
      <CookieConsent gaId={GA_MEASUREMENT_ID} />
    </html>
  );
}
