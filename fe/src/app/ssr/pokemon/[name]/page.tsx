import Link from "next/link";
import { notFound } from "next/navigation";

import { PokemonCard } from "@/components/pokemon-card";
import { getPokemonSSR } from "@/lib/pokemon";

type SSRPokemonPageProps = {
  params: Promise<{ name: string }>;
};

export const dynamic = "force-dynamic";

export default async function SSRPokemonPage({ params }: SSRPokemonPageProps) {
  const { name } = await params;
  const pokemon = await getPokemonSSR(name).catch(() => null);

  if (!pokemon) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-cyan-50/60 px-6 py-16">
      <PokemonCard pokemon={pokemon} mode="SSR" />
      <Link href="/" className="chip-link">
        Volver al inicio
      </Link>
    </main>
  );
}
