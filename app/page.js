import Hero from "./components/Hero";
import Vision from "./components/Vision";
import Match from "./components/Match";
import WhyPhotographer from "./components/WhyPhotographer";
import PhotoBanner from "./components/PhotoBanner";
import Itinerary from "./components/Itinerary";
import Gallery from "./components/Gallery";
import Faq from "./components/Faq";
import Tioto from "./components/Tioto";
import Pricing from "./components/Pricing";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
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
        <Itinerary />
        <Gallery />
        <Faq />
        <Tioto />
        <Pricing />
        <Services />
        <Testimonials />
        <Approche />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
