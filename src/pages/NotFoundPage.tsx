import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <p className="font-label text-label-md text-light-secondary">CorePack</p>
      <h1 className="mt-2 font-headline text-headline-lg">Pantalla no encontrada</h1>
      <p className="mt-3 font-body text-body-md text-light-on-surface-variant">
        La ruta solicitada no forma parte del catalogo publicado.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-12 w-fit items-center rounded-full bg-brand-navy px-5 font-label text-label-md text-white"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
