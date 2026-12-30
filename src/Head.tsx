import type { Project } from "./features/home/projects";
import { contact } from "./features/home/contact";
import { name, origin, preview } from "./site";

export function Head({ path, project }: { path: string; project?: Project }) {
  const url = origin + path;
  const title = project ? `${project.pageTitle} | ${name}`
    : `${name} | Desarrollador de software en México`;
  const description = project?.text ??
    "Desarrollo sitios web, sistemas de gestión y software a medida para negocios en México. Conoce mis proyectos y cuéntame qué necesitas.";
  const person = { "@id": origin + "/#persona" };
  const website = { "@id": origin + "/#website" };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", ...person, name, alternateName: "Ángel de Jesús Sánchez Romero",
        jobTitle: "Desarrollador de software independiente", url: origin + "/",
        sameAs: [contact.github, contact.linkedin] },
      { "@type": "WebSite", ...website, name: `${name} · Desarrollo de software`,
        url: origin + "/", inLanguage: "es-MX", author: person },
      { "@type": "WebPage", "@id": url + "#webpage", url, name: title,
        description, inLanguage: "es-MX", isPartOf: website, author: person,
        mainEntity: project ? {
          "@type": "CreativeWork", name: project.title, description, creator: person,
          image: origin + project.image, url,
        } : person },
    ],
  };
  const token = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={name} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <link rel="canonical" href={url} />
      {path === "/" && token && <meta name="google-site-verification" content={token} />}
      <meta property="og:site_name" content={name} />
      <meta property="og:locale" content="es_MX" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={origin + preview} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Ángel Sánchez, desarrollador de software. Ilustración en tinta azul de un escritorio con una computadora." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={origin + preview} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }} />
    </>
  );
}
