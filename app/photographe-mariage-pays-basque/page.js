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
        <Vision
          cardBottom="2%"
          p1={"C'est la rencontre de deux êtres, le début d'une nouvelle aventure à partager, mais également une journée remplie de bonheur, de complicité et de festivités entourés de vos proches."}
          p2={"C'est autour de cette belle dualité que s'articule ma vision, « Fiesta Del Amore » : capturer toute l'intensité de vos sentiments, les émotions sincères, les larmes de joie et ces petits instants de tendresse qui rendent votre histoire si particulière. Mais aussi immortaliser l'énergie de la fête, les éclats de rire, la spontanéité des retrouvailles entre amis et les danses jusqu'au bout de la nuit."}
          p3Before={"Mon ambition est de créer un "}
          p3After={" bien plus qu'un simple récit en images : un véritable voyage dans le temps qui vous permettra de ressentir à nouveau chaque instant de cette journée exceptionnelle ! De l'émotion intense de votre engagement aux derniers instants de fête sur la piste de danse. Préparez-vous à sourire, à verser quelques larmes et à retrouver toute la magie de cette journée, où votre histoire d'amour rencontre la joie de ceux qui la célèbrent à vos côtés."}
        />
        <Match />
        <WhyPhotographer
          p1Before="Votre mariage est un moment exceptionnel, rempli d'émotions, qui passera à une vitesse folle. Une fois cette belle journée terminée, que restera-t-il ? "
          p1Highlight="Les instants s'effacent peu à peu, mais vos photographies traversent le temps et préservent ces précieux souvenirs !"
          p2="C'est ici que mon travail prend tout son sens. Faire appel à un photographe, c'est choisir de pouvoir revivre chaque sourire, chaque émotion, chaque regard tendre et chaque instant de complicité avec la même intensité."
          p3="Mon objectif est d'immortaliser la beauté de votre histoire et la sincérité de vos émotions, tout en vous laissant profiter pleinement de votre journée. Ensemble, faisons de vos photos le premier grand trésor de votre vie à deux !"
        />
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
