import Image from "next/image";
import Link from "next/link";
import type { PokemonListItem } from "@/lib/pokeapi";

export default function PokemonCard({ pokemon }: { pokemon: PokemonListItem }) {
  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      className="rounded-lg bg-white p-3 text-center shadow transition hover:scale-105"
    >
      <Image
        src={pokemon.sprite}
        alt={pokemon.name}
        width={120}
        height={120}
        className="mx-auto"
      />
      <p className="text-sm text-gray-500">
        #{String(pokemon.id).padStart(3, "0")}
      </p>
      <p className="font-semibold capitalize">{pokemon.name}</p>
    </Link>
  );
}
