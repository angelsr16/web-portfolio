import { FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import AboutSection from "./components/AboutSection";
import { HeroSection, Navigation } from "./components/HeroSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { contact, whatsappUrl } from "./contact";

export default function Home() {
  return (
    <div id="inicio">
      <a className="sr-only focus:not-sr-only" href="#principal">
        Saltar al contenido
      </a>
      <Navigation />
      <main id="principal">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <section id="contacto" className="bg-[#edf4ff]">
          <div className="wrap section flex flex-wrap items-center justify-between gap-8">
            <div>
              <h2>
                ¿Tienes un proyecto en mente?{" "}
                <em className="block">Hablemos.</em>
              </h2>
              <p className="mt-5">
                Cuéntame qué necesitas y vemos juntos por dónde empezar.
              </p>
            </div>
            <div className="contact-links flex min-w-0 flex-col items-start gap-3">
              <a
                className="primary"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={21} /> Escríbeme por WhatsApp
              </a>
              <a className="link" href={`mailto:${contact.email}`}>
                {contact.email} <FiArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 py-6 text-sm md:py-8">
        <span className="mr-auto w-full font-semibold sm:w-auto">
          © {new Date().getFullYear()} Ángel Sánchez
        </span>
        <a href={contact.github} className="link">
          GitHub <FiArrowUpRight />
        </a>
        <a href={contact.linkedin} className="link">
          LinkedIn <FiArrowUpRight />
        </a>
        {/* <a href="#inicio" aria-label="Volver al inicio" className="link ml-auto w-11 sm:ml-0"><FiArrowUp size={20}/></a> */}
      </footer>
    </div>
  );
}
