import { FiDownload } from "react-icons/fi";
import { contact } from "../contact";

const services = [
  ["Sitios web profesionales", "Creo un sitio donde tus clientes puedan conocer lo que haces, revisar tus servicios y ponerse en contacto contigo."],
  ["Sistemas de gestión", "Si llevas pedidos, inventarios o expedientes en archivos separados, puedo reunirlos en una herramienta que tu equipo consulte y actualice."],
  ["Software a medida", "Desarrollo aplicaciones adaptadas a tu forma de trabajar, desde un sistema de reservas hasta un portal privado para tus clientes."],
  ["Digitalización y automatización", "Convierto formatos de papel en formularios digitales y automatizo tareas repetitivas como generar reportes o enviar recordatorios."],
];

export default function AboutSection() {
  return (
    <>
      <section id="servicios" className="bg-[#f5f8fc]">
        <div className="wrap section split">
          <h2>¿En qué puedo <em>ayudarte?</em></h2>
          <div className="divide-y divide-line">
            {services.map(([title, text], index) => (
              <div key={title} className="flex gap-4 py-7 first:pt-0 last:pb-0 md:gap-7">
                <span aria-hidden="true" className="pt-1 font-mono text-sm text-accent">0{index + 1}</span>
                <div><h3>{title}</h3><p className="mt-2">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="sobre-mi" className="wrap section split">
        <div>
          <h2>Sobre mí<span className="text-accent">.</span></h2>
          <a href={contact.cv} className="link mt-4 text-accent" download="Angel-Sanchez-CV.pdf">Descargar CV <FiDownload/></a>
        </div>
        <div className="space-y-5">
          <p>Soy Ángel de Jesús Sánchez Romero, ingeniero en Sistemas Computacionales por el Instituto Tecnológico Superior de Xalapa. He desarrollado sitios para empresas y sistemas para el Ayuntamiento de San Juan Bautista Tuxtepec, Oaxaca.</p>
          <p>Trabajo directamente contigo. Primero me cuentas cómo haces las cosas hoy y qué te gustaría cambiar. Acordamos qué debe resolver la primera versión, te muestro los avances y probamos juntos la aplicación antes de la entrega.</p>
          <div className="border-t border-line pt-5">
            <h3>Herramientas que uso</h3>
            <p className="mt-3">Para las interfaces uso TypeScript, React, Next.js, Angular y Tailwind CSS. En el servidor trabajo con Node.js o Python y FastAPI. Según el proyecto, utilizo PostgreSQL, MongoDB, Redis, Docker, Firebase o AWS.</p>
          </div>
        </div>
      </section>
    </>
  );
}
