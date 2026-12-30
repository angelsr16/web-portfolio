import { trackWhatsApp } from "../../analytics";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { ProjectGallery } from "./components/ProjectGallery";
import { whatsappUrl } from "./contact";
import { featured, projectPath, type Project } from "./projects";

export function ProjectPage({ project }: { project: Project }) {
  const next = featured[(featured.indexOf(project) + 1) % featured.length];
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <nav className="wrap flex h-17 items-center justify-between lg:h-21" aria-label="Principal">
          <a href="/" className="name">Ángel Sánchez<span className="text-accent">.</span></a>
          <a href="/#proyectos" className="link ml-auto mr-5 hidden sm:inline-flex">
            <FiArrowLeft /> Todos los proyectos
          </a>
          <a href={whatsappUrl} onClick={() => trackWhatsApp("directo")} target="_blank" rel="noopener noreferrer" aria-label="Escríbeme por WhatsApp"
            className="whatsapp grid place-items-center rounded-full bg-[#087e55] text-white hover:bg-[#066646]">
            <FaWhatsapp aria-hidden="true" />
          </a>
        </nav>
      </header>
      <main className="wrap">
        <a href="/#proyectos" className="link mt-4 text-accent sm:hidden"><FiArrowLeft /> Todos los proyectos</a>
        <article className="pt-6 pb-12 md:py-16">
          <h1 className="max-w-4xl text-balance">{project.title}</h1>
          <p className="mt-3"><em className="text-2xl md:text-3xl">{project.category}</em></p>
          <ProjectGallery key={project.slug} project={project} />
          <div className="split">
            <div>
              <h2 className="text-2xl">Tecnologías</h2>
              <p className="tools">{project.tools}</p>
              {project.url && <a className="link text-accent" href={project.url} target="_blank"
                rel="noopener noreferrer">Visitar sitio <FiArrowUpRight /></a>}
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl">El reto</h2>
              <p>{project.need}</p>
              <h2 className="pt-4 text-2xl">Mi solución</h2>
              <p>{project.solution}</p>
              <a href="/#contacto" className="primary mt-4">Hablemos de tu proyecto <FiArrowRight /></a>
            </div>
          </div>
        </article>
        <nav aria-label="Siguiente proyecto" className="border-t border-line py-8">
          <span className="block text-sm text-slate-600">Siguiente proyecto</span>
          <a href={projectPath(next)} className="link text-accent">{next.title} <FiArrowRight className="shrink-0" /></a>
        </nav>
      </main>
    </>
  );
}
