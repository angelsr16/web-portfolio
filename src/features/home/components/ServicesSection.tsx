import { useState } from "react";
import { useServiceDialog } from "./useServiceDialog";
import { FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { featured, projectPath } from "../projects";
import { services, type Service } from "../services";

type Props = { onQuote: (service: Service) => void };

export function ServicesSection({ onQuote }: Props) {
  const [selected, setSelected] = useState<Service>();

  return (
    <section id="servicios" className="bg-[#f5f8fc]">
      <div className="wrap section split">
        <h2>¿En qué puedo <em>ayudarte?</em></h2>
        <ol className="divide-y divide-line" role="list">
          {services.map((service, index) => (
            <li key={service.id} className="grid grid-cols-[auto_1fr] items-baseline gap-x-3 py-5 first:pt-0 last:pb-0 md:gap-x-6 md:py-7">
              <span aria-hidden="true" className="font-mono text-sm text-accent">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p className="col-span-full mt-2 md:col-start-2">{service.summary}</p>
              <button
                className="link col-span-full mt-1 justify-self-start text-accent md:col-start-2"
                aria-haspopup="dialog"
                aria-label={`Más información sobre ${service.title}`}
                onClick={() => setSelected(service)}
              >
                Más información <FiArrowUpRight aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>
      {selected && (
        <ServiceDetails service={selected} onDismiss={() => setSelected(undefined)} onQuote={onQuote} />
      )}
    </section>
  );
}

function ServiceDetails({ service, onDismiss, onQuote }: Props & {
  service: Service;
  onDismiss: () => void;
}) {
  const { dialog, close, startDrag, moveDrag, endDrag } = useServiceDialog();
  const related = "related" in service ? featured.find(p => p.slug === service.related) : null;

  return (
    <dialog
      ref={dialog}
      className="service-details"
      aria-labelledby="service-title"
      onCancel={event => {
        event.preventDefault();
        close();
      }}
      onClose={event => {
        onDismiss();
        if (event.currentTarget.returnValue === "quote") onQuote(service);
      }}
      onClick={event => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="service-panel">
        <div className="service-grip" aria-hidden="true"
          onPointerDown={startDrag} onPointerMove={moveDrag}
          onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag} />
        <div className="service-heading">
          <h2 id="service-title">{service.title}</h2>
          <button className="grid size-11 shrink-0 place-items-center hover:text-accent"
            aria-label="Cerrar información" onClick={() => close()}>
            <FiX size={23} />
          </button>
        </div>
        <div className="service-body" tabIndex={0} role="region" aria-label="Detalles del servicio">
          <p>{service.intro}</p>
          <h3>Ejemplos de soluciones</h3>
          <dl className="divide-y divide-line">
            {service.examples.map(([label, example]) => (
              <div key={label} className="service-example">
                <dt className="font-semibold text-ink">{label}</dt>
                <dd>{example}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3">{service.features}</p>
          {related && (
            <a className="mt-3 inline-flex min-h-11 items-center gap-2 text-accent hover:underline"
              href={projectPath(related)}>
              <span>Ver proyecto · {related.title}</span> <FiArrowUpRight className="shrink-0" aria-hidden="true" />
            </a>
          )}
          <div className="mt-6 border-t border-line pt-5">
            <h3>¿Cómo calculo el costo?</h3>
            <p className="mt-2">{service.pricing}</p>
          </div>
        </div>
        <div className="service-actions">
          <strong>{service.price}</strong>
          <button onClick={() => close("quote")} className="primary">
            Solicitar una cotización <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
