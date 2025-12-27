import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutGhost from "./components/AboutGhost";
import PortfolioCapabilities from "./components/PortfolioCapabilities";
import ProjectsSection from "./components/ProjectsSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <section id="hero">
        <Hero />
      </section>
      <section id="about">
        <AboutGhost />
      </section>
      <section id="services">
        <PortfolioCapabilities />
      </section>
      <section id="portfolio">
        <ProjectsSection />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </>
  );
}


