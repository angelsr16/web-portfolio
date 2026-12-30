import galleries from "virtual:project-images";

export const featured = [
  {
    title: "SOINSA",
    slug: "soinsa",
    pageTitle: "SOINSA | Sitio web y portal de clientes",
    category: "Sitio empresarial y portal privado",
    need: "SOINSA necesitaba atender a dos públicos desde el mismo sitio. Quienes buscaban soluciones de tratamiento de agua industrial querían conocer los servicios y contactar a la empresa. Sus clientes, en cambio, necesitaban un espacio privado para consultar la documentación de los servicios contratados.",
    solution: "Diseñé la parte pública del sitio para que los visitantes pudieran explorar los servicios y enviar una consulta. Para los clientes desarrollé un portal con cuentas individuales. Desde ahí, el personal de SOINSA puede subir y organizar los documentos por cliente, y cada persona accede únicamente a los archivos que la empresa comparte con ella.",
    alt: "Página de SOINSA sobre tratamiento de agua industrial",
    text: "Desarrollé el sitio de SOINSA y un portal privado donde cada cliente accede a sus documentos con su propia cuenta.",
    tools: "Angular · Firebase · Tailwind CSS",
    url: "https://www.soinsa.com.mx",
  },

  {
    title: "Sánchez García RH Consultores",
    slug: "sanchez-garcia-rh",
    pageTitle: "Sánchez García RH | Sitio web de asesoría",
    category: "Sitio web de servicios profesionales",
    need: "Una persona que busca orientación sobre su pensión puede tener una pregunta concreta sin saber qué tipo de asesoría pedir. El reto era explicar a qué se dedica la firma y ayudar a cada visitante a identificar el servicio que mejor se ajusta a su situación.",
    solution: "Organicé los servicios de pensiones, protección financiera y asesoría fiscal en secciones independientes para que cada visitante pudiera ir directamente al tema de su interés. Incluí una presentación de la firma y su equipo, junto con un formulario para explicar cada caso. También integré enlaces a las redes sociales y un acceso directo a WhatsApp para quienes prefieren conversar por mensaje.",
    alt: "Portada del sitio de asesoría en recursos humanos y pensiones",
    text: "Diseñé un sitio donde los visitantes pueden solicitar asesoría sobre pensiones, protección financiera y temas fiscales por formulario o WhatsApp.",
    tools: "React · Vite · Tailwind CSS · Firebase Hosting",
    url: "https://sanchezgarciarhconsultores.com",
  },
  {
    title: "Grupo La Victoria",
    slug: "grupo-la-victoria",
    pageTitle: "Grupo La Victoria | Catálogo y contacto por WhatsApp",
    category: "Catálogo de materiales para construcción",
    need: "En Grupo La Victoria, la atención de cada cotización depende del tipo de material que busca el cliente y de la zona donde se realiza la obra. El sitio debía facilitar la búsqueda en el catálogo y dirigir cada solicitud a la oficina correspondiente, en Veracruz o en Ciudad de México.",
    solution: "Dividí el catálogo en dos secciones, una de aceros y otra de tuberías y conexiones. Al solicitar una cotización, el visitante elige la línea de productos y la zona de atención en un formulario breve. Con esos datos, el sitio abre el chat de WhatsApp de la oficina indicada. También integré los datos de contacto y la ubicación de ambas oficinas en Google Maps.",
    alt: "Página de inicio de Grupo La Victoria con perfiles de acero y tubería de PVC",
    text: "Creé un catálogo de aceros, tuberías y conexiones con un formulario que dirige cada consulta por WhatsApp a la oficina de Veracruz o de Ciudad de México.",
    tools: "React · TypeScript · Tailwind CSS",
    url: "https://grupolavictoria.mx/",
  },
  {
    title: "Plataforma integral de gestión de obras públicas",
    slug: "gestion-de-obras-publicas",
    pageTitle: "Gestión de obras públicas | Sistema municipal",
    category: "Sistema de gestión y portal ciudadano",
    need: "El personal municipal necesitaba dar seguimiento a cada obra y reunir en un mismo lugar la información del proyecto, sus contratos y sus nóminas. Parte de esa información también debía estar disponible para la ciudadanía, de modo que cualquier persona pudiera localizar una obra en su colonia y consultar su avance.",
    solution: "Desarrollé una plataforma donde el personal municipal registra las obras, actualiza su avance y administra los contratos y las nóminas. A partir de los datos registrados, automaticé la generación de documentos oficiales en PDF e incorporé reportes estadísticos. Para la consulta pública, creé un portal con un mapa interactivo que permite ubicar cada obra y ver su avance en tiempo real.",
    alt: "Portal ciudadano de Orizaba con mapa y consulta de obras",
    text: "Integré el control de obras, contratos y nóminas en una plataforma municipal con un mapa público para consultar los avances en tiempo real.",
    tools: "Angular · Firebase · Tailwind CSS",
  },
].map(project => {
  const files = galleries[project.slug];
  if (!files?.length) throw new Error(`Faltan capturas en public/images/proyectos/${project.slug}`);
  const images = files.map((file, index) => {
    const label = file.replace(/\.\w+$/, "").replace(/^\d+/, "").replace(/[-_]+/g, " ").trim();
    return {
      src: `/images/proyectos/${project.slug}/${encodeURIComponent(file)}`,
      alt: index === 0 ? project.alt : `${project.title} · ${label || `Captura ${index + 1}`}`,
    };
  });
  return { ...project, image: images[0].src, images };
});

export type Project = (typeof featured)[number];
export const projectPath = (project: Project) => `/proyectos/${project.slug}/`;
