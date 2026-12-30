import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { Project } from "../projects";

export function ProjectGallery({ project }: { project: Project }) {
  const { images } = project;
  const [active, setActive] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const last = images.length - 1;

  useEffect(() => {
    const rail = thumbnails.current;
    const selected = rail?.children[active] as HTMLElement | undefined;
    if (rail && selected) {
      rail.scrollTo({ left: selected.offsetLeft - (rail.clientWidth - selected.offsetWidth) / 2 });
    }
  }, [active]);

  function show(index: number) {
    const track = viewport.current;
    if (track) track.scrollTo({ left: index * track.clientWidth });
  }

  function navigate(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = new Map([
      ["ArrowLeft", Math.max(0, active - 1)],
      ["ArrowRight", Math.min(last, active + 1)],
      ["Home", 0],
      ["End", last],
    ]).get(event.key);
    if (target === undefined) return;
    event.preventDefault();
    show(target);
    if (thumbnails.current?.contains(event.target as Node)) {
      const button = thumbnails.current.querySelectorAll("button")[target];
      button.focus({ preventScroll: true });
    }
  }

  if (!last) {
    return <img className="my-8 h-auto w-full rounded-lg object-contain md:my-12"
      src={images[0].src} alt={images[0].alt} fetchPriority="high" />;
  }

  return (
    <section aria-label={`Capturas de ${project.title}`} aria-roledescription="carrusel"
      className="my-8 md:my-12" onKeyDown={navigate}>
      <div ref={viewport} className="gallery-scroll flex aspect-[1210/756] snap-x snap-mandatory rounded-lg shadow-[0_3px_16px_#101f3c14]"
        onScroll={({ currentTarget }) => {
          const index = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
          setActive(Math.max(0, Math.min(index, last)));
        }}>
        {images.map(({ src, alt }, index) => (
          <img key={src} src={src} alt={alt} aria-hidden={index !== active}
            draggable={false} loading={index ? "lazy" : "eager"} fetchPriority={index ? "auto" : "high"}
            className="size-full shrink-0 snap-start object-contain" />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-1 sm:mt-5 sm:gap-4">
        <button className="gallery-arrow" aria-label="Imagen anterior" onClick={() => show(active ? active - 1 : last)}>
          <FiChevronLeft />
        </button>
        <div ref={thumbnails} className="gallery-scroll relative flex min-w-0 gap-2 py-1 sm:gap-3">
          {images.map(({ src, alt }, index) => (
            <button key={src} aria-label={`Mostrar imagen ${index + 1} de ${images.length}, ${alt}`}
              aria-current={index === active} onClick={() => show(index)}
              className="h-12 w-20 shrink-0 overflow-hidden rounded-md border-2 border-transparent bg-slate-50 opacity-65 transition-opacity hover:opacity-100 focus-visible:-outline-offset-4 aria-current:border-accent aria-current:opacity-100 sm:h-16 sm:w-28">
              <img src={src} alt="" loading="lazy" className="size-full object-contain" />
            </button>
          ))}
        </div>
        <button className="gallery-arrow" aria-label="Imagen siguiente" onClick={() => show(active === last ? 0 : active + 1)}>
          <FiChevronRight />
        </button>
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Imagen {active + 1} de {images.length}, {images[active]?.alt}
      </span>
    </section>
  );
}
