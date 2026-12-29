import { useRef, useState } from "react";
import { FiArrowUpRight, FiPlus, FiX } from "react-icons/fi";
import { featured } from "../projects";

type Project = (typeof featured)[number];

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project>();
  const dialog = useRef<HTMLDialogElement>(null);

  function preview(project: Project) {
    setSelected(project);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <section
      id="proyectos"
      className="wrap border-t border-line pb-12 md:pb-24"
    >
      <h2 className="my-8 md:my-12">
        Proyectos seleccionados<span className="text-accent">.</span>
      </h2>
      <div className="grid gap-x-8 gap-y-9 md:gap-y-12 md:grid-cols-2">
        {featured.map((project) => (
          <article key={project.image} className="flex min-w-0 flex-col">
            <button
              onClick={() => preview(project)}
              className="screen"
              aria-label={`Ampliar imagen de ${project.title}`}
            >
              <img
                src={`/images/${project.image}.webp`}
                alt={project.alt}
                loading="lazy"
              />
            </button>
            <div className="mt-5 flex grow flex-col items-start md:mt-6">
              <h3>{project.title}</h3>
              <p className="mt-2 grow md:mt-3">{project.text}</p>
              <p className="tools">{project.tools}</p>
              {project.url ? (
                <a
                  className="link text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={project.url}
                  aria-label={`Visitar sitio de ${project.title}`}
                >
                  Visitar sitio <FiArrowUpRight />
                </a>
              ) : (
                <div></div>
              )}
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="preview-title"
        onClose={() => setSelected(undefined)}
        className="m-auto max-h-[90dvh] w-[94%] max-w-6xl overscroll-contain rounded-lg backdrop:bg-slate-950/65"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-white px-5 py-3 text-ink">
          <strong id="preview-title">{selected?.title}</strong>
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Cerrar"
            className="grid size-11 shrink-0 place-items-center"
          >
            <FiX size={22} />
          </button>
        </div>
        {selected && (
          <img
            className="w-full"
            src={`/images/${selected.image}.webp`}
            alt={selected.alt}
          />
        )}
      </dialog>
    </section>
  );
}
