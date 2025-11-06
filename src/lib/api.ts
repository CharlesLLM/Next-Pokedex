import { Pokemon, Type } from '@/types/pokemon';

interface PokemonListResponse {
  data: Pokemon[];
}

const API_BASE_URL = 'https://nestjs-pokedex-api.vercel.app';

export async function fetchPokemonList(
  page: number = 1,
  limit: number = 50,
  typeId?: number,
  name?: string
): Promise<PokemonListResponse> {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (typeId) {
      params.append('typeId', typeId.toString());
    }

    if (name && name.trim()) {
      params.append('name', name.trim());
    }

    const response = await fetch(`${API_BASE_URL}/pokemons?${params.toString()}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
    }

    const data = await response.json();

    return {
      data: data || [],
    };
  } catch (error) {
    console.error('Error fetching Pokemon list:', error);
    throw error;
  }
}

export async function fetchPokemonById(pokedexId: number): Promise<Pokemon> {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemons/${pokedexId}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching Pokemon #${pokedexId}:`, error);
    throw error;
  }
}

export async function fetchTypes(): Promise<Type[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/types`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch types: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching types:', error);
    throw error;
  }
}
