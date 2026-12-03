import Link from "next/link";
import Hero from "./components/Hero";
import Vision from "./components/Vision";
import Match from "./components/Match";
import WhyPhotographer from "./components/WhyPhotographer";
import PhotoBanner from "./components/PhotoBanner";
import Faq from "./components/Faq";
import Tioto from "./components/Tioto";
import Pricing from "./components/Pricing";
import Approche from "./components/Approche";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const SITE_URL = "https://tioto-photographe-mariage.fr";

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service-photographie-mariage`,
  name: "Photographie de mariage à Bordeaux et en Gironde",
  serviceType: "Photographie de mariage",
  description:
    "Reportage photographique de mariage à Bordeaux et en Gironde : préparatifs, cérémonie, photos de couple, portraits de famille, cocktail et soirée. Une approche naturelle et spontanée pour immortaliser les émotions et les moments importants de votre journée.",
  url: `${SITE_URL}/`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Gironde" },
    { "@type": "City", name: "Bordeaux" },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <main>
        <Hero />
        <Vision />
        <Match />
        <WhyPhotographer />
        <PhotoBanner />
        <Faq />
        <Tioto />
        <Pricing />
        <Approche
          intro16b={[
            "Je me déplace également en dehors de la Gironde : retrouvez mon travail de ",
            <Link href="/photographe-mariage-pays-basque" key="pays-basque">photographe mariage Pays Basque</Link>,
            " ou de ",
            <Link href="/photographe-mariage-landes" key="landes">photographe mariage Landes</Link>,
            ".",
          ]}
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
