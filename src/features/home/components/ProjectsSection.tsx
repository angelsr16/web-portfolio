import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { featured, projectPath } from "../projects";

export function ProjectsSection() {
  const [index, setIndex] = useState<number>();
  const selected = index === undefined ? undefined : featured[index];
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const viewer = dialog.current;
    if (!viewer || index === undefined) return;
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
  }, [index]);

  function changeProject(step: number) {
    setIndex(current => current === undefined ? current
      : (current + step + featured.length) % featured.length);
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
        {featured.map((project, position) => (
          <article key={project.image} className="flex min-w-0 flex-col">
            <button
              onClick={() => setIndex(position)}
              aria-haspopup="dialog"
              className="screen"
              aria-label={`Ampliar imagen de ${project.title}`}
            >
              <img
                src={project.image}
                alt={project.alt}
                loading="lazy"
              />
            </button>
            <div className="mt-5 flex grow flex-col items-start md:mt-6">
              <h3>{project.title}</h3>
              <p className="mt-2 grow md:mt-3">{project.text}</p>
              <p className="tools">{project.tools}</p>
              <div className="flex flex-wrap gap-x-6">
                <a className="link text-accent" href={projectPath(project)}
                  aria-label={`Ver proyecto de ${project.title}`}>Ver proyecto <FiArrowUpRight /></a>
                {project.url && (
                  <a
                    className="link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.url}
                    aria-label={`Visitar sitio de ${project.title}`}
                  >
                    Visitar sitio <FiArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="preview-title"
        onClose={() => setIndex(undefined)}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") changeProject(-1);
          if (event.key === "ArrowRight") changeProject(1);
        }}
        className="m-auto max-h-[90dvh] w-[94%] max-w-6xl overscroll-contain rounded-lg backdrop:bg-slate-950/65"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-white px-5 py-3 text-ink">
          <strong id="preview-title" aria-live="polite">{selected?.title}</strong>
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Cerrar"
            className="grid size-11 shrink-0 place-items-center"
          >
            <FiX size={22} />
          </button>
        </div>
        {selected && (
          <>
            <img
              key={selected.image}
              className="max-h-[65dvh] w-full object-contain"
              src={selected.image}
              alt={selected.alt}
            />
            <div className="flex items-center justify-between px-3 py-2 text-ink">
              <button className="grid size-11 place-items-center hover:text-accent"
                aria-label="Proyecto anterior" onClick={() => changeProject(-1)}>
                <FiChevronLeft size={23} />
              </button>
              <span className="text-sm tabular-nums">{featured.indexOf(selected) + 1} de {featured.length}</span>
              <button className="grid size-11 place-items-center hover:text-accent"
                aria-label="Proyecto siguiente" onClick={() => changeProject(1)}>
                <FiChevronRight size={23} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
