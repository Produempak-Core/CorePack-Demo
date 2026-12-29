import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PrototypeNav from "../components/PrototypeNav";
import { getScreen } from "../data/catalog";
import NotFoundPage from "./NotFoundPage";

function runInlineScripts(host: HTMLElement) {
  const scripts = Array.from(host.querySelectorAll("script"));
  for (const oldScript of scripts) {
    const nextScript = document.createElement("script");
    for (const attr of Array.from(oldScript.attributes)) {
      nextScript.setAttribute(attr.name, attr.value);
    }
    nextScript.textContent = oldScript.textContent;
    oldScript.replaceWith(nextScript);
  }
}

export default function ScreenPage() {
  const { route = "" } = useParams();
  const navigate = useNavigate();
  const screen = getScreen(route);
  const hostRef = useRef<HTMLDivElement>(null);
  const [html, setHtml] = useState("");
  const [css, setCss] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!screen) return;
    let cancelled = false;
    setHtml("");
    setCss("");
    setError("");
    document.title = `${screen.title} · CorePack`;

    Promise.all([
      fetch(screen.htmlPath).then((response) => {
        if (!response.ok) throw new Error("No se pudo cargar la pantalla");
        return response.text();
      }),
      fetch(screen.cssPath).then((response) => (response.ok ? response.text() : "")),
    ])
      .then(([nextHtml, nextCss]) => {
        if (cancelled) return;
        setHtml(nextHtml);
        setCss(nextCss);
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setError(reason instanceof Error ? reason.message : "Error de carga");
      });

    return () => {
      cancelled = true;
    };
  }, [screen]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !html) return;
    host.innerHTML = html;
    runInlineScripts(host);

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      if (href.startsWith("#/")) {
        event.preventDefault();
        navigate(href.slice(1));
      }
    };

    const onSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement | null;
      const action = form?.getAttribute("action");
      if (!form || !action?.startsWith("#/")) return;
      event.preventDefault();
      navigate(action.slice(1));
    };

    host.addEventListener("click", onClick);
    host.addEventListener("submit", onSubmit);
    return () => {
      host.removeEventListener("click", onClick);
      host.removeEventListener("submit", onSubmit);
    };
  }, [html, navigate]);

  if (!screen) {
    return <NotFoundPage />;
  }

  return (
    <div className="min-h-screen">
      {css ? <style>{css}</style> : null}
      {error ? (
        <main className="mx-auto max-w-xl px-6 py-16">
          <h1 className="font-headline text-headline-md">No se pudo abrir la pantalla</h1>
          <p className="mt-2 font-body text-body-md">{error}</p>
          <Link to="/" className="mt-4 inline-block text-brand-orange">
            Volver al inicio
          </Link>
        </main>
      ) : (
        <div ref={hostRef} className={`screen-host ${screen.bodyClass}`} />
      )}
      <PrototypeNav currentRoute={screen.route} />
    </div>
  );
}
