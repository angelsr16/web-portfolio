import { trackWhatsApp } from "../../../analytics";
import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../contact";

const sections = [
  ["inicio", "Inicio"],
  ["proyectos", "Proyectos"],
  ["servicios", "Servicios"],
  ["sobre-mi", "Sobre mí"],
  ["preguntas", "Preguntas"],
];

function useActiveSection() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let positions: { id: string; start: number }[] = [];
    let end = 0;
    let previous = "";

    function update() {
      const y = window.scrollY;
      let current = "inicio";
      for (const { id, start } of positions) {
        if (start > y) break;
        current = id;
      }
      if (y >= end) current = "contacto";
      if (current !== previous) {
        previous = current;
        setActive(current);
      }
    }

    // Recalculate boundaries only when layout changes, including FAQ expansion.
    function measure() {
      const marker = Math.max(100, window.innerHeight * 0.28);
      const y = window.scrollY;
      positions = sections.map(section => ({
        id: section.id,
        start: section.getBoundingClientRect().top + y - marker,
      }));
      end = document.documentElement.scrollHeight - window.innerHeight - 2;
      update();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    sections.forEach(section => resize.observe(section));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return active;
}

export function Navigation() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <nav aria-label="Principal" className="wrap flex h-17 items-center justify-between lg:h-21"
        onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
        onKeyDown={event => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}>
        <a href="#inicio" className="name">Ángel Sánchez<span className="text-accent">.</span></a>
        <a href="#contacto" aria-current={active === "contacto" ? "location" : undefined} className="nav-item ml-auto hidden items-center gap-1 py-3 text-accent lg:order-1 lg:ml-0 lg:inline-flex">Contacto <FiArrowUpRight size={18}/></a>
        <a
          href={whatsappUrl}
          onClick={() => trackWhatsApp("directo")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbeme por WhatsApp (abre en otra pestaña)"
          className="whatsapp grid place-items-center rounded-full bg-[#087e55] text-white hover:bg-[#066646]"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>
        <button type="button" className="ml-2 flex size-11 shrink-0 items-center justify-end lg:hidden" ref={toggle}
          aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="menu"
          onClick={() => setOpen(!open)}>
          {open ? <FiX size={23}/> : <FiMenu size={23}/>}
        </button>
        <div id="menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-69px)] flex-col items-start gap-1 overflow-y-auto overscroll-contain border-b border-line bg-white px-[6%] pb-5 lg:static lg:flex lg:max-h-none lg:flex-row lg:gap-7 lg:overflow-visible lg:border-0 lg:p-0 xl:gap-10`}>
          {sections.map(([id, label]) => (
            <a className="nav-item w-full py-3 lg:w-auto" key={id} href={`#${id}`}
              aria-current={active === id ? "location" : undefined}>
              <span>{label}</span>
            </a>
          ))}
          <a className="nav-item w-full py-3 text-accent lg:hidden" href="#contacto"
            aria-current={active === "contacto" ? "location" : undefined}>
            <span>Contacto</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export function HeroSection() {
  return (
    <section className="wrap hero">
      <div>
        <h1>Soy Ángel Sánchez<span className="text-accent">,</span>
          <em className="block">desarrollador de software.</em>
        </h1>
        <p>Creo sitios web para que tus clientes te encuentren y desarrollo sistemas a medida para simplificar el trabajo diario de tu negocio.</p>
        <div className="actions flex flex-wrap items-center gap-x-7 gap-y-2">
          <a href="#proyectos" className="primary">Ver mis proyectos <FiArrowDown size={18}/></a>
          <a href="#contacto" className="link">Hablemos de tu proyecto <FiArrowDown size={18}/></a>
        </div>
      </div>
      <img src="/images/escritorio.webp" alt="" width="1200" height="800" fetchPriority="high"/>
    </section>
  );
}
