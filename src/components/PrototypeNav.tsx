import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { catalog, searchScreens } from "../data/catalog";

interface PrototypeNavProps {
  currentRoute: string;
}

export default function PrototypeNav({ currentRoute }: PrototypeNavProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchScreens(query).slice(0, 12), [query]);

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {open ? (
        <section
          aria-label="Mapa de navegacion"
          className="mb-3 w-80 rounded-md border border-light-outline-variant bg-white p-4 shadow-lg"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-title text-title-lg">Mapa</h2>
            <button
              type="button"
              className="rounded-full px-3 py-1 font-label text-label-sm text-light-secondary"
              onClick={() => setOpen(false)}
            >
              Cerrar
            </button>
          </div>
          <label className="mb-3 block">
            <span className="sr-only">Buscar pantalla</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar pantalla"
              className="min-h-10 w-full rounded-full border border-light-outline-variant px-3 font-body text-body-sm"
            />
          </label>
          <Link to="/mapa" className="mb-2 block font-label text-label-sm text-brand-orange">
            Abrir mapa completo
          </Link>
          <Link to="/home-institucional" className="mb-2 block font-label text-label-sm text-brand-navy">
            Ir al sitio institucional
          </Link>
          <ul className="max-h-64 overflow-auto">
            {results.map((screen) => (
              <li key={screen.route}>
                <Link
                  to={`/${screen.route}`}
                  className={`block rounded-sm px-2 py-2 font-body text-body-sm ${
                    screen.route === currentRoute ? "bg-light-secondary-container" : "hover:bg-light-surface-container-low"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {screen.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 font-body text-body-sm text-light-on-surface-variant">
            {catalog.screens.length} pantallas
          </p>
        </section>
      ) : null}
      <button
        type="button"
        className="min-h-12 rounded-full bg-brand-navy px-4 font-label text-label-md text-white shadow-lg"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        Mapa
      </button>
    </div>
  );
}
