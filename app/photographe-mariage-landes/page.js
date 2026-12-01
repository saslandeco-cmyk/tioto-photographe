import Hero from "../components/Hero";
import Vision from "../components/Vision";
import Match from "../components/Match";
import WhyPhotographer from "../components/WhyPhotographer";
import PhotoBanner from "../components/PhotoBanner";
import Itinerary from "../components/Itinerary";
import Gallery from "../components/Gallery";
import Faq from "../components/Faq";
import Tioto from "../components/Tioto";
import Pricing from "../components/Pricing";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import Approche from "../components/Approche";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const SITE_URL = "https://tioto-photographe-mariage.fr";
const PAGE_PATH = "/photographe-mariage-landes";
const TITLE = "Photographe mariage Landes | Tioto Photographe";
const DESCRIPTION =
  "Photographe de mariage dans les Landes, je capture vos émotions avec des photos naturelles et spontanées. Découvrez mon approche et mes prestations.";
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

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Photographie et vidéo de mariage dans les Landes",
  serviceType: "Photographie et vidéo de mariage",
  description:
    "Reportage photo et vidéo de mariage, des préparatifs à la soirée, dans les Landes.",
  areaServed: { "@type": "AdministrativeArea", name: "Landes" },
  provider: { "@id": `${SITE_URL}/#business` },
};

export default function PhotographeMariageLandes() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <main>
        <Hero
          line2="dans les Landes"
          imageAlt="Un couple de mariés se tient la main et se regarde devant un mur enduit, dans les Landes"
        />
        <Vision />
        <Match />
        <WhyPhotographer />
        <PhotoBanner />
        <Itinerary />
        <Gallery />
        <Faq />
        <Tioto />
        <Pricing />
        <Services />
        <Testimonials />
        <Approche
          titleLine1={"Photographe de mariage dans les Landes :"}
          titleLine2="des souvenirs authentiques pour revivre chaque émotion"
          intro1={"Il y a des journées qui restent gravées dans une vie. Un sourire échangé au moment de se dire oui, une larme discrète pendant les vœux, les embrassades des proches, les rires autour d'un verre ou encore cette énergie communicative qui envahit la piste de danse en fin de soirée… Un mariage est une succession d'instants précieux qui forment ensemble le récit d'une journée unique : la vôtre."}
          intro2={"C'est cette richesse humaine qui me passionne dans mon métier de photographe de mariage. Mon rôle ne consiste pas simplement à produire de jolies images, mais à raconter votre histoire avec sincérité, en conservant les petits détails, les émotions et tous ces moments que vous n'aurez peut-être même pas remarqués sur le moment."}
          intro3={"Si vous recherchez un photographe de mariage dans les Landes, je vous propose une approche naturelle et spontanée de la photographie. Mon objectif est de réaliser un reportage qui vous ressemble, sans artifices inutiles, pour vous permettre de retrouver intacte l'atmosphère de votre mariage lorsque vous regarderez vos photos."}
          subtitle1={"Photographe de mariage dans les Landes : privilégier les instants vrais et les émotions spontanées"}
          intro4={"Il n'existe pas deux mariages identiques. Certains couples choisissent une réception dans une belle propriété landaise, d'autres préfèrent une célébration en pleine nature, une ambiance bohème ou une journée plus intimiste avec leur famille et leurs amis."}
          intro5={"Les Landes offrent justement une grande diversité de possibilités pour organiser une belle journée de mariage. Mais au-delà du lieu, de la décoration ou du nombre d'invités, ce qui rend chaque célébration particulière, ce sont avant tout les personnes qui la composent."}
          intro6={"C'est pourquoi je privilégie une photographie de reportage, dans laquelle les événements se déroulent naturellement. J'observe, je me déplace discrètement et je reste attentif à ce qui se passe autour de moi pour capturer les émotions au bon moment."}
          intro7={"Bien sûr, je peux vous accompagner lorsque cela est nécessaire. Pour réaliser quelques portraits de couple ou organiser les photos avec vos proches, je saurai vous guider afin que tout se passe simplement."}
          intro8={"En revanche, je ne souhaite pas transformer votre mariage en une longue séance photo. Vous n'avez pas besoin de connaître les bonnes poses ni de jouer un rôle devant l'objectif."}
          intro9={"Restez simplement vous-mêmes, profitez de vos invités et vivez pleinement cette journée. Je suis là pour en conserver les plus beaux souvenirs."}
          subtitle2="Des photos de mariage dans les Landes entre nature, authenticité et élégance"
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
