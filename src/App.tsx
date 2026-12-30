import { AnalyticsPreference } from "./AnalyticsPreference";
import Home from "./features/home/Home";
import { featured, projectPath } from "./features/home/projects";
import { ProjectPage } from "./features/home/ProjectPage";

export default function App({ path = "/" }: { path?: string }) {
  const project = featured.find(item => projectPath(item) === path);
  if (project || path === "/") {
    return (
      <>
        {project ? <ProjectPage project={project} /> : <Home />}
        <AnalyticsPreference />
      </>
    );
  }
  return <main className="wrap section"><h1>Página no encontrada</h1><a className="link mt-6 text-accent" href="/">Volver al inicio</a></main>;
}
