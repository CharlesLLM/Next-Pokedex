'use client';

import { useEffect, useState, useCallback } from 'react';
import { Pokemon, Type } from '@/types/pokemon';
import { fetchPokemonList, fetchTypes } from '@/lib/api';
import { PokemonCard } from '@/components/PokemonCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { Search } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<number | undefined>(undefined);
  const [limit, setLimit] = useState(50);

  const loadPokemons = useCallback(
    async (pageNum: number) => {
      try {
        const response = await fetchPokemonList(
          pageNum,
          limit,
          selectedType,
          searchQuery
        );

        setPokemons(response.data);
      } catch (err) {
        setError('Failed to load Pokémon. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [limit, selectedType, searchQuery]
  );

  const loadTypes = useCallback(async () => {
    try {
      const typesData = await fetchTypes();
      setTypes(typesData);
    } catch (err) {
      console.error('Failed to load types:', err);
    }
  }, []);

  useEffect(() => {
    loadTypes();
  }, [loadTypes]);

  useEffect(() => {
    loadPokemons(page);
  }, [searchQuery, selectedType, limit, page, loadPokemons]);

  const handleSearchChange = (search: string) => {
    setSearchQuery(search);
  };

  const handleTypeChange = (typeId: number | undefined) => {
    setSelectedType(typeId);
  };

  const handleLimitChange = (limitValue: string) => {
    const newLimit = parseInt(limitValue) > 0 ? parseInt(limitValue) : 50;

    setLimit(newLimit);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 size-5" />
          <input
            type="text"
            placeholder="Rechercher un pokémon..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="text-black w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 outline-none transition-all bg-white shadow-sm placeholder:text-gray-400"
          />
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Filtrer par type
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleTypeChange(undefined)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedType === undefined
                    ? 'bg-gray-900 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                Tous
              </button>
              {types.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleTypeChange(type.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedType === type.id
                      ? 'bg-red-600 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  <Image
                    src={type.image}
                    alt={type.name}
                    width={16}
                    height={16}
                    className="object-contain"
                  />
                  <span className="capitalize">{type.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Résultats par page
            </label>
            <input
              type="number"
              onChange={(e) => handleLimitChange(e.target.value)}
              className="text-black w-20 p-2 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 outline-none transition-all bg-white shadow-sm placeholder:text-gray-400"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-8">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : pokemons.length === 0 ? (
        <p className="text-center my-20 text-2xl font-bold text-gray-900 mb-2">
          Aucun Pokémon trouvé
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {pokemons.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </div>
  );
}
