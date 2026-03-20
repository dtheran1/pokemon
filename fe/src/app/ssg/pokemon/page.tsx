import Link from "next/link";

import { staticPokemonNames } from "@/lib/pokemon";

export default function SSGPokemonIndexPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-orange-50/70 px-6 py-16">
      <section className="w-full max-w-2xl rounded-3xl border border-orange-200 bg-white p-8 shadow-xl">
        <p className="font-mono text-xs uppercase tracking-wider text-orange-700">
          SSG Index
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Pokemon pre-generados
        </h1>
        <p className="mt-3 text-slate-600">
          Estas paginas se construyen en build gracias a generateStaticParams.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {staticPokemonNames.map((name) => (
            <Link key={name} href={`/ssg/pokemon/${name}`} className="chip-link capitalize">
              {name}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
