"use client";

import { useState } from "react";
import type { PokemonListItem } from "@/lib/pokeapi";
import PokemonCard from "./PokemonCard";

export default function SearchBar({
  pokemons,
}: {
  pokemons: PokemonListItem[];
}) {
  const [query, setQuery] = useState("");

  // Filtre côté client par nom ou par numéro
  const q = query.trim().toLowerCase();
  const filtered = pokemons.filter(
    (p) => p.name.includes(q) || String(p.id) === q
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Rechercher par nom ou numéro..."
        className="mb-6 w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-red-500"
      />

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500">Aucun Pokémon trouvé.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
        </div>
      )}
    </div>
  );
}
