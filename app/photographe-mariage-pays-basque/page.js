import Hero from "../components/Hero";
import Vision from "../components/Vision";
import Match from "../components/Match";
import WhyPhotographer from "../components/WhyPhotographer";
import PhotoBanner from "../components/PhotoBanner";
import Faq from "../components/Faq";
import Tioto from "../components/Tioto";
import Pricing from "../components/Pricing";
import Approche from "../components/Approche";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const SITE_URL = "https://tioto-photographe-mariage.fr";
const PAGE_PATH = "/photographe-mariage-pays-basque";
const TITLE = "Photographe mariage Pays Basque | Tioto Films";
const DESCRIPTION =
  "Photographe de mariage au Pays Basque, Tioto Films réalise des reportages photo naturels et spontanés à Biarritz, Saint-Jean-de-Luz et sur toute la côte basque.";
const OG_IMAGE = "/images/photographe-mariage-bordeaux.webp";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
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

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Photographie et vidéo de mariage au Pays Basque",
  serviceType: "Photographie et vidéo de mariage",
  description:
    "Reportage photo et vidéo de mariage, des préparatifs à la soirée, au Pays Basque.",
  areaServed: { "@type": "AdministrativeArea", name: "Pays Basque" },
  provider: { "@id": `${SITE_URL}/#business` },
};

export default function PhotographeMariagePaysBasque() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <main>
        <Hero
          line2="au Pays Basque"
          imageAlt="Un couple de mariés se tient la main et se regarde devant un mur enduit, au Pays Basque"
        />
        <Vision />
        <Match />
        <WhyPhotographer />
        <PhotoBanner />
        <Faq />
        <Tioto />
        <Pricing />
        <Approche />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
