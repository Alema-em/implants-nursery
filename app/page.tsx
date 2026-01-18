import Hero from "../componets/Hero";
import About from "../componets/About";

import Gallery from "../componets/Gallery";
import Process from "@/componets/Process";
import GalleryPreview from "@/componets/GalleryPreview";
import Testimonials from "@/componets/Testimonials";
import FinalCTA from "@/componets/FinalCTA";
import Footer from "@/componets/Footer";
import Map from "@/componets/Map";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      
      <GalleryPreview />
      <Process />
      <Testimonials />
      <FinalCTA />
      <Map />
      <Footer />
    </>
  );
}
