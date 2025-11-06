'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Pokemon } from '@/types/pokemon';
import { fetchPokemonById } from '@/lib/api';
import { TypeBadge } from '@/components/TypeBadge';
import { StatBar } from '@/components/StatBar';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ArrowLeft } from 'lucide-react';

export default function PokemonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        const id = parseInt(params.id as string);
        const data = await fetchPokemonById(id);
        setPokemon(data);

      } catch (err) {
        setError('Failed to load Pokémon details. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      loadPokemon();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center p-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {error}
        </h2>
        <button
          onClick={() => router.push('/')}
          className="mt-4 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Retour
        </button>
      </div>
    );
  }

  const statsTotal = Object.values(pokemon.stats).reduce((sum, value) => sum + value, 0);
  const hasEvolutions = pokemon.evolutions.length > 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
      >
        <ArrowLeft className="size-5 transition-transform" />
        <span className="font-medium">Retour</span>
      </button>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-red-100 p-8 flex items-center gap-8">
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            width={300}
            height={300}
            className="relative object-contain"
            priority
          />

          <div className="text-left space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 capitalize">
              #{pokemon.pokedexId.toString().padStart(3, '0')}
            </h2>

            <h1 className="text-5xl font-bold text-gray-900 capitalize">
              {pokemon.name}
            </h1>

            <div className="flex gap-3">
              {pokemon.types.map((type) => (
                <TypeBadge key={type.name} type={type} />
              ))}
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Stats</h2>
            <div className="space-y-4">
              <StatBar label="PV" value={pokemon.stats.HP} />
              <StatBar label="Attaque" value={pokemon.stats.attack} />
              <StatBar label="Défense" value={pokemon.stats.defense} />
              <StatBar label="Attaque spéciale" value={pokemon.stats.special_attack} />
              <StatBar label="Défense spéciale" value={pokemon.stats.special_defense} />
              <StatBar label="Vitesse" value={pokemon.stats.speed} />
            </div>

            <div className="text-2xl font-bold text-gray-900 mt-6">
              Total : {statsTotal}
            </div>
          </section>

          {hasEvolutions && (
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Evolutions
              </h2>
              {pokemon.evolutions.length > 0 && (
                <div className="flex flex-wrap items-center gap-4">
                  {pokemon.evolutions.map((evolution) => (
                    <Link
                      key={evolution.pokedexId}
                      href={`/pokemon/${evolution.pokedexId}`}
                      className="bg-gray-100 rounded-xl p-6 border-2 border-gray-200 hover:border-red-500 transition-all hover:shadow-lg cursor-pointer size-36 flex justify-center items-center"
                    >
                        <div className="flex flex-col items-center text-center gap-1">
                          <div className="text-lg font-bold text-gray-900 capitalize">
                            {evolution.name}
                          </div>
                          <div className="text-sm text-gray-600">
                            #{evolution.pokedexId.toString().padStart(3, '0')}
                          </div>
                        </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
