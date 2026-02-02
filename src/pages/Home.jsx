import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import OfficeGallery from "../components/OfficeGallery";
import Services from "../components/Services";
import Footer from "../components/Footer";
import AboutDoctor from "../components/AboutDoctor";


export default function Home() {
  return (
    <>
    
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <section id="about">
        <AboutDoctor />
      </section>
      <section id="office">
        <OfficeGallery />
      </section>
      <section id="services">
        <Services />
      </section>
      
      <Footer />
    </>
  );
}
