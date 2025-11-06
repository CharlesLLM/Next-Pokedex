'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Pokemon } from '@/types/pokemon';
import { TypeBadge } from './TypeBadge';

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link href={`/pokemon/${pokemon.pokedexId}`}>
      <div className="group rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-300 overflow-hidden cursor-pointer h-full">
        <div className="bg-gray-50 p-6 flex items-center justify-center h-48">
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            width={160}
            height={160}
            className="object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-lg"
          />
        </div>

        <div className="p-4 space-y-3 bg-red-50">
          <h3 className="font-bold text-lg text-gray-900 capitalize truncate">
            #{pokemon.pokedexId.toString()} {pokemon.name}
          </h3>

          <div className="flex gap-2">
            {pokemon.types.map((type) => (
              <TypeBadge key={type.name} type={type} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
