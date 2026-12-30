import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

// Use the same React tree for the initial HTML and the interactive client.
const temp = await mkdtemp("node_modules/.portfolio-ssr-");
try {
  await build({ logLevel: "error", build: { ssr: "src/prerender.tsx", outDir: temp } });
  const { paths, render, robots, sitemap } = await import(pathToFileURL(join(temp, "prerender.js")));
  const template = await readFile("dist/index.html", "utf8");
  for (const path of [...paths, "/404.html"]) {
    const html = render(path, template);
    if (!html.includes("<h1") || !html.includes('name="robots"')) {
      throw new Error(`Incomplete HTML for ${path}`);
    }
    const file = join("dist", path.endsWith("/") ? path + "index.html" : path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  await writeFile("dist/sitemap.xml", sitemap);
  await writeFile("dist/robots.txt", robots);
  console.log(`Generated ${paths.length} pages, 404.html, sitemap.xml and robots.txt`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
