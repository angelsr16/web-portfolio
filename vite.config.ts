import { readdirSync, watchFile, unwatchFile } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function projectImages(): Plugin {
  const id = "virtual:project-images";
  const directory = resolve("public/images/proyectos");
  const isImage = (name: string) => !name.startsWith(".") && /\.(webp|avif|png|jpe?g)$/i.test(name);
  const folders = () => readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith("."));
  const order = new Intl.Collator("es", { numeric: true });

  const cleanup: Array<() => void> = [];
  return {
    name: "project-images",
    resolveId(source) {
      if (source === id) return "\0" + id;
    },
    load(source) {
      if (source !== "\0" + id) return;
      const galleries: Record<string, string[]> = {};
      for (const folder of folders()) {
        galleries[folder.name] = readdirSync(resolve(directory, folder.name), { withFileTypes: true })
          .filter(file => file.isFile() && isImage(file.name))
          .map(file => file.name)
          .sort((a, b) => Number(b === "00-portada.webp") - Number(a === "00-portada.webp") || order.compare(a, b));
      }
      return `export default ${JSON.stringify(galleries)}`;
    },
    configureServer(server) {
      // Watch directory metadata only, including on hosts that miss native file events.
      function refresh() {
        const module = server.moduleGraph.getModuleById("\0" + id);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      }
      for (const folder of folders()) {
        const path = resolve(directory, folder.name);
        watchFile(path, { interval: 600, persistent: false }, refresh);
        cleanup.push(() => unwatchFile(path, refresh));
      }
    },
    closeBundle() {
      for (const stop of cleanup.splice(0)) stop();
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), projectImages()],
});
