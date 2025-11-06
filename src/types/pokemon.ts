export interface Pokemon {
  id: number;
  pokedexId: number;
  name: string;
  image: string;
  sprite: string;
  stats: {
    HP: number;
    attack: number;
    defense: number;
    special_attack: number;
    special_defense: number;
    speed: number;
  };
  types: Type[];
  generation: number;
  evolutions: Evolution[];
}

export interface Type {
  id: number;
  name: string;
  image: string;
}

export interface Evolution {
  name: string;
  pokedexId: number;
}
