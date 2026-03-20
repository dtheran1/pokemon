import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#22d3ee_0%,transparent_38%),radial-gradient(circle_at_80%_0%,#f97316_0%,transparent_34%),linear-gradient(120deg,#fff7ed_0%,#f0fdfa_55%,#ecfeff_100%)]" />
      <section className="relative z-10 w-full max-w-4xl rounded-3xl border border-white/60 bg-white/70 p-8 shadow-2xl backdrop-blur md:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
          Next.js + Tailwind
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
          Pokemon Explorer
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">
          Frontend con ejemplos reales de renderizado en servidor: SSR para datos
          siempre frescos y SSG para paginas pre-generadas ultrarapidas.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Link
            href="/ssr/pokemon/pikachu"
            className="group rounded-2xl border border-cyan-200 bg-cyan-50 p-5 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-cyan-700">
              SSR
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Pokemon en vivo</h2>
            <p className="mt-2 text-slate-600">
              Renderiza en cada request y trae datos actualizados desde la API.
            </p>
          </Link>

          <Link
            href="/ssg/pokemon/pikachu"
            className="group rounded-2xl border border-orange-200 bg-orange-50 p-5 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-orange-700">
              SSG
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Pokemon estatico</h2>
            <p className="mt-2 text-slate-600">
              Pre-generado en build para respuestas instantaneas.
            </p>
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link href="/dashboard" className="chip-link">
            Dashboard Pokemon
          </Link>
          <Link href="/ssr/pokemon/charizard" className="chip-link">
            SSR Charizard
          </Link>
          <Link href="/ssg/pokemon/bulbasaur" className="chip-link">
            SSG Bulbasaur
          </Link>
          <Link href="/ssg/pokemon" className="chip-link">
            Lista SSG
          </Link>
        </div>
      </section>
    </main>
  );
}
