import { FiDownload } from "react-icons/fi";
import { contact } from "../contact";

export default function AboutSection() {
  return (
    <section id="sobre-mi" className="wrap section split">
      <div>
        <h2>
          Sobre mí<span className="text-accent">.</span>
        </h2>
        <a
          href={contact.cv}
          className="link mt-4 text-accent"
          download="Angel-Sanchez-CV.pdf"
        >
          Descargar CV <FiDownload />
        </a>
      </div>
      <div className="space-y-5">
        <p>
          Soy Ángel de Jesús Sánchez Romero, ingeniero en Sistemas
          Computacionales por el Instituto Tecnológico Superior de Xalapa. He
          desarrollado sitios para empresas y sistemas para el Ayuntamiento de
          San Juan Bautista Tuxtepec, Oaxaca.
        </p>
        <p>
          Trabajo directamente contigo desde la primera conversación hasta la
          entrega. Me interesa conocer cómo es un día de trabajo en tu negocio.
          Así podemos decidir qué resolver primero y probar juntos cada avance.
        </p>
        <div className="border-t border-line pt-5">
          <h3>Herramientas que uso</h3>
          <p className="mt-3">
            Creo interfaces con TypeScript, React, Next.js, Angular y Tailwind CSS.
            Para desarrollar e integrar API, uso Node.js o Python con FastAPI.
            Según el proyecto, también trabajo con PostgreSQL, MongoDB, Redis,
            Docker, Firebase y AWS.
          </p>
        </div>
      </div>
    </section>
  );
}
