import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App";
import { featured, projectPath } from "./features/home/projects";
import { Head } from "./Head";
import { origin } from "./site";

export const paths = ["/", ...featured.map(projectPath)];

export function render(path: string, template: string) {
  const project = featured.find(item => projectPath(item) === path);
  const meta = path === "/404.html"
    ? '<title>Página no encontrada | Ángel Sánchez</title><meta name="robots" content="noindex">'
    : renderToStaticMarkup(<Head project={project} path={path} />);
  return template
    .replace(/<title>.*?<\/title>/, () => meta)
    .replace('<div id="root"></div>', () => `<div id="root">${renderToString(<App path={path} />)}</div>`);
}

export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>
`;
export const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
