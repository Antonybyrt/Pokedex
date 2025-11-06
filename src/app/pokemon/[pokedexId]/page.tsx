"use client";

import { useParams } from "next/navigation";
import { usePokemonDetail } from "@/hooks/usePokemonDetail";
import { PokemonImageCard } from "@/components/pokemon/PokemonImageCard";
import { PokemonStatsCard } from "@/components/pokemon/PokemonStatsCard";
import { EvolutionSection } from "@/components/pokemon/EvolutionSection";
import { PokemonLoadingSpinner } from "@/components/pokemon/PokemonLoadingSpinner";
import { PokemonNotFound } from "@/components/pokemon/PokemonNotFound";
import { BackgroundBlobs } from "@/components/pokemon/BackgroundBlobs";
import { BackButton } from "@/components/pokemon/BackButton";

export default function PokemonDetailPage() {
  const params = useParams();
  const pokedexId = Number(params.pokedexId);
  const { pokemon, loading, evolutions } = usePokemonDetail(pokedexId);

  if (loading) {
    return <PokemonLoadingSpinner message="Chargement du pokémon..." />;
  }

  if (!pokemon) {
    return <PokemonNotFound />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundBlobs />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        <BackButton />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <PokemonImageCard pokemon={pokemon} />
          <PokemonStatsCard pokemon={pokemon} />
        </div>

        <EvolutionSection evolutions={evolutions} />
      </div>
    </div>
  );
}

