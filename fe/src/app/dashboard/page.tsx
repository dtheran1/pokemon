import Link from "next/link";

import { getPokemonList } from "@/lib/pokemon";

type DashboardPageProps = {
  searchParams: Promise<{ page?: string }>;
};

const PAGE_SIZE = 24;

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const currentPage = Math.max(1, Number(params.page ?? "1") || 1);
  const offset = (currentPage - 1) * PAGE_SIZE;

  const data = await getPokemonList(PAGE_SIZE, offset);
  const totalPages = Math.max(1, Math.ceil(data.count / PAGE_SIZE));

  return (
    <main className="flex flex-1 flex-col bg-[linear-gradient(160deg,#e0f2fe_0%,#fff7ed_50%,#f0fdfa_100%)] px-6 py-12">
      <section className="mx-auto w-full max-w-6xl rounded-3xl border border-white/70 bg-white/75 p-6 shadow-2xl backdrop-blur md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-700">
              Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-5xl">
              Lista de Pokemon
            </h1>
            <p className="mt-2 text-slate-600">
              Mostrando {offset + 1} - {Math.min(offset + PAGE_SIZE, data.count)} de {data.count}
            </p>
          </div>

          <Link href="/" className="chip-link">
            Volver al inicio
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.results.map((pokemon, index) => {
            const number = offset + index + 1;

            return (
              <Link
                key={pokemon.name}
                href={`/ssr/pokemon/${pokemon.name}`}
                className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg"
              >
                <p className="font-mono text-xs text-slate-500">#{number}</p>
                <p className="mt-2 text-lg font-semibold capitalize text-slate-900">
                  {pokemon.name}
                </p>
                <p className="mt-2 text-sm text-cyan-700">Ver detalle (SSR)</p>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          {currentPage > 1 ? (
            <Link href={`/dashboard?page=${currentPage - 1}`} className="chip-link">
              Anterior
            </Link>
          ) : (
            <span className="chip-link pointer-events-none opacity-45">Anterior</span>
          )}

          <p className="font-mono text-sm text-slate-700">
            Pagina {currentPage} de {totalPages}
          </p>

          {currentPage < totalPages ? (
            <Link href={`/dashboard?page=${currentPage + 1}`} className="chip-link">
              Siguiente
            </Link>
          ) : (
            <span className="chip-link pointer-events-none opacity-45">Siguiente</span>
          )}
        </div>
      </section>
    </main>
  );
}
