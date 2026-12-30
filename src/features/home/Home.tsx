import { useRef, useState } from "react";
import { ServicesSection } from "./components/ServicesSection";
import type { Service } from "./services";
import { FiArrowUpRight } from "react-icons/fi";
import { ContactSection } from "./components/ContactSection";
import { Questions } from "./components/Questions";
import AboutSection from "./components/AboutSection";
import { HeroSection, Navigation } from "./components/HeroSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { contact } from "./contact";

export default function Home() {
  const [project, setProject] = useState("");
  const form = useRef<HTMLFormElement>(null);

  function requestQuote(service: Service) {
    setProject(service.option);
    requestAnimationFrame(() => {
      form.current?.focus({ preventScroll: true });
      form.current?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <div id="inicio">
      <a className="sr-only focus:not-sr-only" href="#principal">
        Saltar al contenido
      </a>
      <Navigation />
      <main id="principal">
        <HeroSection />
        <ProjectsSection />
        <ServicesSection onQuote={requestQuote} />
        <AboutSection />
        <Questions />
        <ContactSection formRef={form} project={project} onChange={setProject} />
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
