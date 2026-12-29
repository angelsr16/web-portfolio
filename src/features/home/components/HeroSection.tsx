import { useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../contact";

const sections = [
  ["inicio", "Inicio"],
  ["proyectos", "Proyectos"],
  ["servicios", "Servicios"],
  ["sobre-mi", "Sobre mí"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <nav aria-label="Principal" className="wrap flex h-17 items-center justify-between md:h-21"
        onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
        onKeyDown={event => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}>
        <a href="#inicio" className="name">Ángel Sánchez<span className="text-accent">.</span></a>
        <a href="#contacto" className="link ml-auto hidden text-accent md:order-1 md:ml-0 md:inline-flex">Contacto <FiArrowUpRight size={18}/></a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbeme por WhatsApp (abre en otra pestaña)"
          className="whatsapp grid place-items-center rounded-full bg-[#087e55] text-white hover:bg-[#066646]"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>
        <button type="button" className="ml-2 flex size-11 shrink-0 items-center justify-end md:hidden" ref={toggle}
          aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="menu"
          onClick={() => setOpen(!open)}>
          {open ? <FiX size={23}/> : <FiMenu size={23}/>}
        </button>
        <div id="menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-white px-[6%] max-h-[calc(100dvh-69px)] overflow-y-auto pb-5 md:static md:max-h-none md:overflow-visible md:flex md:flex-row md:gap-8 md:border-0 md:p-0 lg:gap-11`}>
          {sections.map(([id, label]) => <a className="py-3 hover:text-accent" key={id} href={`#${id}`}>{label}</a>)}
          <a className="py-3 text-accent md:hidden" href="#contacto">Contacto</a>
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
        <p>Desarrollo sitios web, sistemas de gestión y aplicaciones a medida para negocios y personas que quieren simplificar su trabajo.</p>
        <div className="actions flex flex-wrap items-center gap-x-7 gap-y-2">
          <a href="#proyectos" className="primary">Ver mis proyectos <FiArrowDown size={18}/></a>
          <a href={whatsappUrl} className="link" target="_blank" rel="noopener noreferrer">Hablemos de tu proyecto <FiArrowUpRight size={18}/></a>
        </div>
      </div>
      <img src="/images/escritorio.webp" alt="" width="1200" height="800" fetchPriority="high"/>
    </section>
  );
}
