import { useState, useEffect } from "react";
import { PokemonService } from "@/services/Pokemon.service";
import type { Pokemon } from "@/types/pokemon";

export function usePokemonDetail(pokedexId: number) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [evolutions, setEvolutions] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchPokemon = async () => {
      setLoading(true);
      const result = await PokemonService.getPokemonById(pokedexId);
      
      if (result.isSuccess() && result.getData()) {
        const pokemonData = result.getData()!;
        setPokemon(pokemonData);
        
        if (pokemonData.evolutions && pokemonData.evolutions.length > 0) {
          const evolutionPromises = pokemonData.evolutions.map(evo =>
            PokemonService.getPokemonById(evo.pokedexId)
          );
          
          const evolutionResults = await Promise.all(evolutionPromises);
          const evolutionData = evolutionResults
            .filter(r => r.isSuccess() && r.getData())
            .map(r => r.getData()!);
          
          setEvolutions(evolutionData);
        }
      }
      setLoading(false);
    };

    if (pokedexId) {
      fetchPokemon();
    }
  }, [pokedexId]);

  return { pokemon, loading, evolutions };
}

