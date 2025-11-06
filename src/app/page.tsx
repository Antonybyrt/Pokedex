"use client";

import { useState, useEffect, useCallback } from "react";
import { PokemonService } from "@/services/Pokemon.service";
import type { Pokemon, Type, PokemonFilters } from "@/types/pokemon";
import { PokemonCard } from "@/components/PokemonCard";
import { PokemonFilters as Filters } from "@/components/PokemonFilters";
import { InfiniteScroll } from "@/components/ui/infinite-scroll";
import { motion } from "framer-motion";

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState<PokemonFilters>({
    limit: 50,
    name: "",
    types: [],
  });

  const fetchPokemons = useCallback(
    async (pageNum: number, reset: boolean = false) => {
      try {
        if (reset) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }

        const params: PokemonFilters = {
          page: pageNum,
          limit: filters.limit || 50,
        };

        if (filters.name) {
          params.name = filters.name;
        }

        if (filters.types && filters.types.length > 0) {
          params.types = filters.types;
        }

        const result = await PokemonService.getPokemons(params);

        if (result.isSuccess() && result.getData()) {
          const pokemonsData = result.getData()!;
          
          if (reset) {
            setPokemons(pokemonsData);
          } else {
            setPokemons((prev) => {
              const existingIds = new Set(prev.map(p => p.pokedexId));
              const newPokemons = pokemonsData.filter(p => !existingIds.has(p.pokedexId));
              return [...prev, ...newPokemons];
            });
          }

          setHasMore(pokemonsData.length === (filters.limit || 50));
          setPage(pageNum);
        }
      } catch (error) {
        console.error("Error fetching pokemons:", error);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [filters]
  );

  const loadMore = useCallback(() => {
    if (!loadingMore && !loading && hasMore) {
      fetchPokemons(page + 1, false);
    }
  }, [loadingMore, loading, hasMore, page, fetchPokemons]);

  useEffect(() => {
    const fetchTypes = async () => {
      const result = await PokemonService.getTypes();
      
      if (result.isSuccess() && result.getData()) {
        setTypes(result.getData()!);
      }
    };

    fetchTypes();
  }, []);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchPokemons(1, true);
  }, [filters.name, filters.types?.join(',')]);

  const handleNameChange = (name: string) => {
    setFilters((prev) => ({ ...prev, name }));
    setPage(1);
    setHasMore(true);
  };

  const handleTypesChange = (types: number[]) => {
    setFilters((prev) => ({ ...prev, types }));
    setPage(1);
    setHasMore(true);
  };

  const handleLimitChange = (limit: number) => {
    setFilters((prev) => ({ ...prev, limit }));
    setPage(1);
    setHasMore(true);
  };

  if (loading && pokemons.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          <p className="text-lg font-semibold text-foreground">Chargement des Pokémons...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="text-center mb-4">
            <h1 className="text-6xl font-bold mb-2 bg-linear-to-r from-red-600 via-yellow-500 to-blue-600 bg-clip-text text-transparent">
              Pokédex
            </h1>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </motion.div>

        <Filters
          name={filters.name || ""}
          selectedTypes={filters.types || []}
          types={types}
          limit={filters.limit || 50}
          onNameChange={handleNameChange}
          onTypesChange={handleTypesChange}
          onLimitChange={handleLimitChange}
        />

        {pokemons.length === 0 ? (
          <div className="text-center py-16 bg-white/60 backdrop-blur-sm rounded-2xl border-2 border-blue-200/50">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl font-semibold text-foreground mb-2">
              Aucun pokémon trouvé
            </p>
            <p className="text-muted-foreground">
              Essayez de modifier vos filtres de recherche
            </p>
          </div>
        ) : (
          <>
            <InfiniteScroll
              isLoading={loadingMore}
              hasMore={hasMore}
              next={loadMore}
              threshold={0.1}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {pokemons.map((pokemon, index) => (
                  <PokemonCard key={pokemon.pokedexId} pokemon={pokemon} index={index} />
                ))}
              </div>
            </InfiniteScroll>
            {loadingMore && (
              <div className="flex justify-center py-12">
                <div className="flex flex-col items-center gap-3">
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 border-3 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-0 border-3 border-blue-500 border-t-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">Chargement de plus de Pokémons...</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
