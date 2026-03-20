import { Pokemon } from "@/lib/pokemon";

type PokemonCardProps = {
  pokemon: Pokemon;
  mode: "SSR" | "SSG";
};

export function PokemonCard({ pokemon, mode }: PokemonCardProps) {
  return (
    <article className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
      <div className="flex items-center justify-between">
        <p className="rounded-full bg-slate-900 px-3 py-1 font-mono text-xs text-white">
          {mode}
        </p>
        <p className="font-mono text-sm text-slate-500">#{pokemon.id}</p>
      </div>

      <h1 className="mt-4 text-4xl font-bold capitalize text-slate-900">{pokemon.name}</h1>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="font-mono text-xs uppercase tracking-wide text-slate-500">Height</p>
          <p className="mt-1 text-xl font-semibold text-slate-800">{pokemon.height}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="font-mono text-xs uppercase tracking-wide text-slate-500">Weight</p>
          <p className="mt-1 text-xl font-semibold text-slate-800">{pokemon.weight}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold capitalize text-cyan-800"
          >
            {type}
          </span>
        ))}
      </div>
    </article>
  );
}
