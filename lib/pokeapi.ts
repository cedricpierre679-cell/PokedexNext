const API = "https://pokeapi.co/api/v2";

export type PokemonListItem = {
  id: number;
  name: string;
  sprite: string;
};

export type PokemonDetail = {
  id: number;
  name: string;
  height: number; // en décimètres
  weight: number; // en hectogrammes
  sprite: string;
  types: string[];
  stats: { name: string; value: number }[];
};

export function spriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export async function getPokemonList(
  limit = 151
): Promise<PokemonListItem[]> {
  const res = await fetch(`${API}/pokemon?limit=${limit}`);
  if (!res.ok) throw new Error("Impossible de charger la liste");
  const data: { results: { name: string; url: string }[] } = await res.json();

  return data.results.map((p) => {
    // L'id est la dernière partie de l'URL : .../pokemon/25/
    const id = Number(p.url.split("/").filter(Boolean).pop());
    return { id, name: p.name, sprite: spriteUrl(id) };
  });
}

export async function getPokemon(id: string): Promise<PokemonDetail | null> {
  const res = await fetch(`${API}/pokemon/${id}`);
  if (!res.ok) return null;
  const d = await res.json();

  return {
    id: d.id,
    name: d.name,
    height: d.height,
    weight: d.weight,
    sprite: spriteUrl(d.id),
    types: d.types.map((t: { type: { name: string } }) => t.type.name),
    stats: d.stats.map(
      (s: { stat: { name: string }; base_stat: number }) => ({
        name: s.stat.name,
        value: s.base_stat,
      })
    ),
  };
}
