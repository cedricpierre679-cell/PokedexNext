import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPokemon } from "@/lib/pokeapi";

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pokemon = await getPokemon(id);

  if (!pokemon) notFound();

  return (
    <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow">
      <Link href="/" className="text-red-600 hover:underline">
        ← Retour
      </Link>

      <Image
        src={pokemon.sprite}
        alt={pokemon.name}
        width={250}
        height={250}
        className="mx-auto"
        priority
      />

      <h1 className="text-center text-3xl font-bold capitalize">
        {pokemon.name}{" "}
        <span className="text-gray-400">
          #{String(pokemon.id).padStart(3, "0")}
        </span>
      </h1>

      <div className="my-3 flex justify-center gap-2">
        {pokemon.types.map((t) => (
          <span
            key={t}
            className="rounded-full bg-red-100 px-3 py-1 text-sm capitalize text-red-700"
          >
            {t}
          </span>
        ))}
      </div>

      <p className="text-center text-sm text-gray-600">
        Taille : {pokemon.height / 10} m · Poids : {pokemon.weight / 10} kg
      </p>

      <h2 className="mb-2 mt-4 font-semibold">Statistiques</h2>
      <ul className="space-y-2">
        {pokemon.stats.map((s) => (
          <li key={s.name}>
            <div className="flex justify-between text-sm capitalize">
              <span>{s.name}</span>
              <span>{s.value}</span>
            </div>
            <div className="h-2 rounded bg-gray-200">
              <div
                className="h-2 rounded bg-red-500"
                style={{ width: `${Math.min(100, (s.value / 150) * 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
