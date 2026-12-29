import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PrototypeNav from "../components/PrototypeNav";
import { catalog, searchScreens, screensByRole } from "../data/catalog";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("todos");

  const visible = useMemo(() => {
    const searched = searchScreens(query);
    if (role === "todos") return searched;
    return searched.filter((screen) => screen.role === role);
  }, [query, role]);

  return (
    <div className="min-h-screen bg-light-background text-light-on-surface">
      <header className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img
              src="./media/brand/logo-mark.png"
              alt="Logotipo de Produempak"
              className="h-14 w-14 rounded-md object-contain"
            />
            <div>
              <p className="font-label text-label-md uppercase tracking-wide text-light-secondary">
                Produempak S.A.S.
              </p>
              <h1 className="font-headline text-headline-lg text-brand-navy">CorePack</h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Mapa de navegacion del ecosistema digital
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/home-institucional"
              className="inline-flex min-h-12 items-center rounded-full bg-brand-navy px-5 font-label text-label-md text-white"
            >
              Sitio institucional
            </Link>
            <Link
              to="/login-corepack"
              className="inline-flex min-h-12 items-center rounded-full bg-brand-orange px-5 font-label text-label-md text-white"
            >
              Entrar a CorePack
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-8">
        <section className="grid gap-4 md:grid-cols-3">
          <article className="overflow-hidden rounded-md bg-white shadow-sm">
            <img
              src="./media/brand/empaque-operarios.png"
              alt="Operarios de empaque en planta"
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-title text-title-lg">Operacion en planta</h2>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                Manufactura, maquila y seguimiento de ordenes.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-md bg-white shadow-sm">
            <img
              src="./media/brand/codificacion-operaria.png"
              alt="Operaria supervisando codificacion"
              className="h-40 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-title text-title-lg">Codificacion y calidad</h2>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                Equipos de marcacion y control de proceso.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-md bg-white shadow-sm">
            <img
              src="./media/brand/logo-certificaciones.png"
              alt="Certificaciones CCS e ISO 9001 SGS"
              className="h-40 w-full object-contain bg-white p-4"
            />
            <div className="p-4">
              <h2 className="font-title text-title-lg">Respaldo y cumplimiento</h2>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                Identidad corporativa y certificaciones.
              </p>
            </div>
          </article>
        </section>

        <section className="rounded-md bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <label className="flex flex-1 flex-col gap-2">
              <span className="font-label text-label-md">Buscar pantalla</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Inventario, nomina, visitantes..."
                className="min-h-12 rounded-full border border-light-outline-variant px-4 font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-2 md:w-64">
              <span className="font-label text-label-md">Rol</span>
              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="min-h-12 rounded-full border border-light-outline-variant px-4 font-body text-body-md"
              >
                <option value="todos">Todos los roles</option>
                {catalog.roles.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="mt-4 font-body text-body-sm text-light-on-surface-variant">
            {visible.length} pantallas disponibles
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {catalog.roles.map((item) => (
            <article key={item.id} className="rounded-md border border-light-outline-variant bg-white p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="font-title text-title-lg text-brand-navy">{item.label}</h2>
                <Link to={`/${item.home}`} className="font-label text-label-sm text-brand-orange">
                  Abrir inicio
                </Link>
              </div>
              <ul className="flex flex-col gap-1">
                {screensByRole(item.id)
                  .slice(0, 4)
                  .map((screen) => (
                    <li key={screen.route}>
                      <Link
                        to={`/${screen.route}`}
                        className="block rounded-sm px-2 py-2 font-body text-body-sm hover:bg-light-surface-container-low"
                      >
                        {screen.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </article>
          ))}
        </section>

        <section>
          <h2 className="mb-4 font-headline text-headline-md">Catalogo completo</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((screen) => (
              <Link
                key={screen.route}
                to={`/${screen.route}`}
                className="overflow-hidden rounded-md border border-light-outline-variant bg-white shadow-sm hover:border-brand-navy"
              >
                {screen.thumb ? (
                  <img src={screen.thumb} alt="" className="h-36 w-full object-cover object-top" />
                ) : (
                  <div className="flex h-36 items-center justify-center bg-light-surface-container-low font-label text-label-md text-light-on-surface-variant">
                    {screen.roleLabel}
                  </div>
                )}
                <div className="p-4">
                  <p className="font-label text-label-sm text-light-secondary">{screen.roleLabel}</p>
                  <h3 className="font-title text-title-lg">{screen.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <PrototypeNav currentRoute="mapa" />
    </div>
  );
}
