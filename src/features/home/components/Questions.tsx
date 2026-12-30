import { FiPlus } from "react-icons/fi";

const questions = [
  [
    "¿Por dónde empiezo si no sé qué servicio elegir?",
    "Cuéntame qué haces hoy y qué te gustaría mejorar. Si recibes citas por WhatsApp, por ejemplo, puedo ayudarte a decidir entre automatizar las confirmaciones o crear una agenda completa. En el formulario puedes elegir «Aún no lo tengo claro».",
  ],
  [
    "¿Qué incluye el precio inicial?",
    "En «Más información» encontrarás un ejemplo de lo que cubre la tarifa básica de cada servicio. Para el software a medida, preparo una cotización personalizada según las funciones que acordemos.",
  ],
  [
    "¿Tengo que pagar una mensualidad?",
    "No. Puedes contratar solo el desarrollo o la configuración inicial. Si quieres que me encargue de la administración o el mantenimiento, te propongo un plan mensual aparte.",
  ],
  [
    "¿Qué gastos se pagan por separado?",
    "El dominio, el alojamiento, las licencias de correo y otros servicios externos pueden tener cargos propios. En la propuesta te indico cuáles aplican a tu proyecto y con qué frecuencia se cobran.",
  ],
  [
    "¿Puedo conservar mi sitio y los datos que ya tengo?",
    "Primero reviso cómo está hecho tu sitio y dónde guardas la información. Así puedo indicarte qué conviene actualizar, qué datos se pueden importar y qué herramientas podemos conectar.",
  ],
  [
    "¿Podemos desarrollar el proyecto por etapas?",
    "Sí. En un gimnasio, por ejemplo, podemos empezar con el registro de socios y las renovaciones, y dejar el acceso con código QR para una segunda etapa. Tú decides qué tiene prioridad.",
  ],
  [
    "¿Cuánto tarda el desarrollo y cómo veré los avances?",
    "El plazo depende de las funciones y de los materiales disponibles. Antes de empezar, te propongo un calendario de entregas. Podemos revisar los avances por videollamada y probar el sistema juntos.",
  ],
  [
    "¿Puedo pedir cambios después de la entrega?",
    "Sí. Si necesitas un ajuste puntual o una función nueva, reviso cómo afecta al resto del sistema y te propongo un costo y un plazo antes de empezar.",
  ],
];

export function Questions() {
  return (
    <section id="preguntas" className="wrap section split border-t border-line" aria-labelledby="faq-title">
      <h2 id="faq-title">Preguntas <em>frecuentes</em></h2>
      <div className="divide-y divide-line">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>
              <span>{question}</span>
              <FiPlus aria-hidden="true" className="shrink-0 text-accent" size={21} />
            </summary>
            <p className="pb-4 md:pb-5">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
