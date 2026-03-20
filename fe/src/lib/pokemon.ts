export type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: string[];
};

export type PokemonListItem = {
  name: string;
  url: string;
};

export type PokemonListResponse = {
  count: number;
  next: string;
  prev: string;
  results: PokemonListItem[];
};

const API_BASE_URL = process.env.POKEMON_API_BASE_URL ?? "http://localhost:8080";
const POKEAPI_BASE_URL =
  process.env.POKEAPI_BASE_URL ?? "https://pokeapi.co/api/v2";

type RawPokemonPayload =
  | Pokemon
  | {
      id: number;
      name: string;
      height: number;
      weight: number;
      types: Array<{ type: { name: string } }>;
    };

function isBackendPokemon(payload: RawPokemonPayload): payload is Pokemon {
  return payload.types.every((item): item is string => typeof item === "string");
}

function normalizePokemon(payload: RawPokemonPayload): Pokemon {
  if (isBackendPokemon(payload)) {
    return payload;
  }

  return {
    id: payload.id,
    name: payload.name,
    height: payload.height,
    weight: payload.weight,
    types: payload.types.map((item) => item.type.name),
  };
}

async function parseResponse(response: Response) {
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message = payload?.error || payload?.message || "No se pudo obtener el pokemon";
    throw new Error(message);
  }

  return normalizePokemon(payload as RawPokemonPayload);
}

async function fetchPokemon(name: string, options?: RequestInit): Promise<Pokemon> {
  try {
    const backendResponse = await fetch(`${API_BASE_URL}/api/v1/pokemon/${name}`, options);
    return parseResponse(backendResponse);
  } catch {
    const pokeAPIResponse = await fetch(`${POKEAPI_BASE_URL}/pokemon/${name}`, options);
    return parseResponse(pokeAPIResponse);
  }
}

export async function getPokemonSSR(name: string): Promise<Pokemon> {
  return fetchPokemon(name, {
    cache: "no-store",
  });
}

export async function getPokemonSSG(name: string): Promise<Pokemon> {
  return fetchPokemon(name, {
    next: { revalidate: 3600 },
  });
}

export async function getPokemonList(limit: number, offset: number): Promise<PokemonListResponse> {
  const backendURL = `${API_BASE_URL}/api/v1/pokemon?limit=${limit}&offset=${offset}`;
  const pokeAPIURL = `${POKEAPI_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`;

  try {
    const response = await fetch(backendURL, { cache: "no-store" });
    if (response.ok) {
      const payload = (await response.json()) as {
        count: number;
        next: string;
        prev: string;
        results: PokemonListItem[];
      };

      return {
        count: payload.count,
        next: payload.next,
        prev: payload.prev,
        results: payload.results,
      };
    }
  } catch {
    // Fallback to PokeAPI when backend is unavailable.
  }

  const fallbackResponse = await fetch(pokeAPIURL, { cache: "no-store" });
  if (!fallbackResponse.ok) {
    throw new Error("No se pudo obtener el listado de pokemones");
  }

  const fallbackPayload = (await fallbackResponse.json()) as {
    count: number;
    next: string;
    previous: string;
    results: PokemonListItem[];
  };

  return {
    count: fallbackPayload.count,
    next: fallbackPayload.next,
    prev: fallbackPayload.previous,
    results: fallbackPayload.results,
  };
}

export const staticPokemonNames = [
  "pikachu",
  "charizard",
  "bulbasaur",
  "squirtle",
  "gengar",
  "eevee",
];
