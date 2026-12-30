import { useEffect, useState } from "react";
import { measurementId, startAnalytics } from "./analytics";

const key = "portfolio-analytics";

export function AnalyticsPreference() {
  const [id, setId] = useState<string>();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    let mounted = true;
    measurementId().then(value => {
      if (!mounted || !value) return;
      setId(value);
      try {
        if (localStorage.getItem(key) === "yes") {
          setAllowed(true);
          startAnalytics(value);
        }
      } catch { /* Storage may be blocked. */ }
    });
    return () => { mounted = false; };
  }, []);

  if (!id) return null;
  function toggle(measurement: string) {
    try {
      localStorage.setItem(key, allowed ? "no" : "yes");
    } catch { /* Apply the choice only to this page. */ }
    if (allowed) location.reload();
    else {
      setAllowed(true);
      startAnalytics(measurement);
    }
  }

  return (
    <aside className="wrap border-t border-line py-4 text-sm text-slate-600">
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3">
        <input type="checkbox" checked={allowed} onChange={() => toggle(id)} className="size-5 shrink-0 accent-accent" />
        Permitir cookies de Google Analytics para medir visitas y clics en WhatsApp.
      </label>
    </aside>
  );
}
