import { origin } from "./site";

const valid = (value: unknown): value is string =>
  typeof value === "string" && /^G-[A-Z0-9]+$/.test(value);

export async function measurementId() {
  if (location.origin !== origin) return;
  const override = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (valid(override)) return override;
  try {
    const response = await fetch("/__/firebase/init.json");
    if (!response.ok) return;
    const { measurementId } = await response.json();
    if (valid(measurementId)) return measurementId;
  } catch {
    // Analytics is optional, including on hosts without Firebase configuration.
  }
}

let enabled = false;
function tag(...args: unknown[]) {
  const host = window as Window & { dataLayer?: unknown[] };
  // gtag expects the arguments object, not a plain array.
  // eslint-disable-next-line prefer-rest-params
  if (args.length) (host.dataLayer ??= []).push(arguments);
}

export function startAnalytics(id: string) {
  if (enabled || !valid(id)) return;
  enabled = true;
  tag("js", new Date());
  tag("config", id, {
    page_location: location.origin + location.pathname,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

export function trackWhatsApp(source: "directo" | "formulario") {
  if (enabled) tag("event", "whatsapp_click", { source_button: source });
}
