import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles/index.css";

const root = document.getElementById("root")!;
const path = location.pathname.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
const app = <StrictMode><App path={path} /></StrictMode>;
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
