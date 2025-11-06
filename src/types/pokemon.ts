export interface PokemonType {
  id: number;
  name: string;
  image: string;
}

export interface Pokemon {
  id: number;
  pokedexId: number;
  name: string;
  image: string;
  sprite: string;
  stats: {
    HP: number;
    speed: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    special_attack: number;
    special_defense: number;
  };
  generation: number;
  evolutions: Array<{
    name: string;
    pokedexId: number;
  }>;
  types: PokemonType[];
}

export interface Type {
  id: number;
  name: string;
  image: string;
}

export interface PokemonFilters {
  page?: number;
  limit?: number;
  typeId?: number;
  types?: number[];
  name?: string;
}

