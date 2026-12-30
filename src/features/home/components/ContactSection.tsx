import { trackWhatsApp } from "../../../analytics";
import { services } from "../services";
import type { FormEvent, RefObject } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { contact, projectInquiry } from "../contact";

function openWhatsApp(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required], textarea[required]")) {
    if (!field.value.trim()) {
      field.setCustomValidity("Completa este campo con texto.");
      field.reportValidity();
      return;
    }
  }
  trackWhatsApp("formulario");
  window.location.assign(projectInquiry(new FormData(form)));
}

type ContactProps = {
  formRef: RefObject<HTMLFormElement | null>;
  project: string;
  onChange: (value: string) => void;
};

export function ContactSection({ formRef, project, onChange }: ContactProps) {
  return (
    <section id="contacto" className="bg-[#edf4ff]" aria-labelledby="contact-title">
      <div className="wrap section split">
        <div className="contact-links min-w-0">
          <h2 id="contact-title">
            ¿Tienes un proyecto en mente? <em className="block">Hablemos.</em>
          </h2>
          <p className="mt-3 md:mt-4">Cuéntame tu idea o describe la tarea que quieres simplificar. Te ayudaré a definir el siguiente paso.</p>
          <a className="link mt-1 text-accent md:mt-2" href={`mailto:${contact.email}`}>
            <span>{contact.email}</span> <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <form ref={formRef} tabIndex={-1} className="inquiry grid min-w-0 grid-cols-1 gap-4 md:gap-5" onSubmit={openWhatsApp} aria-labelledby="contact-title">
          <div className="fields">
            <label>
              Tu nombre
              <input name="name" autoComplete="name" required maxLength={80}
                onInput={event => event.currentTarget.setCustomValidity("")} />
            </label>
            <label>
              Tipo de proyecto
              <select name="project" required value={project} onChange={event => onChange(event.target.value)}>
                <option value="" disabled>Elige una opción</option>
                {services.map(service => <option key={service.id}>{service.option}</option>)}
                <option>Portal para clientes</option>
                <option>Gestión documental</option>
                <option>Integración de aplicaciones</option>
                <option>Mejora de un sitio existente</option>
                <option>Otro proyecto</option>
                <option>Aún no lo tengo claro</option>
              </select>
            </label>
          </div>
          <label>
            ¿Qué necesitas?
            <textarea name="description" rows={4} required maxLength={600}
              onInput={event => event.currentTarget.setCustomValidity("")}
              placeholder="Quiero que mi equipo pueda actualizar los pedidos desde el celular." />
          </label>
          <div className="fields">
            <label>
              Presupuesto <span>(opcional)</span>
              <input name="budget" maxLength={60} placeholder="Monto o rango en MXN" />
            </label>
            <label>
              Fecha estimada <span>(opcional)</span>
              <input name="date" maxLength={60} placeholder="Por ejemplo, en tres meses" />
            </label>
          </div>
          <div>
            <button className="primary" type="submit" aria-describedby="whatsapp-note">
              <FaWhatsapp size={21} aria-hidden="true" /> Continuar en WhatsApp
            </button>
            <p id="whatsapp-note">Podrás editar el mensaje antes de enviarlo.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
