import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import Services from "../components/Services";
import CTA from "../components/CTA";
import Innovation from "../components/Innovation";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Benefits />
      <Services />
      <CTA />
      <Innovation />
      <Contact />
      <Footer />
    </>
  );
}
