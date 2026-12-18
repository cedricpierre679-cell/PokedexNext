import SearchBar from "@/components/SearchBar";
import { getPokemonList } from "@/lib/pokeapi";

export default async function HomePage() {
  const pokemons = await getPokemonList(151);

  return (
    <div>
      <h1 className="mb-4 text-3xl font-bold">Pokémon</h1>
      <SearchBar pokemons={pokemons} />
    </div>
  );
}
