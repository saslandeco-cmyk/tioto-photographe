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

export default function Home() {
  return (
    <>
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
