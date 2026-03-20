import Link from "next/link";
import { notFound } from "next/navigation";

import { PokemonCard } from "@/components/pokemon-card";
import { getPokemonSSG, staticPokemonNames } from "@/lib/pokemon";

type SSGPokemonPageProps = {
  params: Promise<{ name: string }>;
};

export const dynamicParams = false;
export const revalidate = 3600;

export async function generateStaticParams() {
  return staticPokemonNames.map((name) => ({ name }));
}

export default async function SSGPokemonPage({ params }: SSGPokemonPageProps) {
  const { name } = await params;
  const pokemon = await getPokemonSSG(name).catch(() => null);

  if (!pokemon) {
    notFound();
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-orange-50/60 px-6 py-16">
      <PokemonCard pokemon={pokemon} mode="SSG" />
      <div className="flex gap-3">
        <Link href="/ssg/pokemon" className="chip-link">
          Lista SSG
        </Link>
        <Link href="/" className="chip-link">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
