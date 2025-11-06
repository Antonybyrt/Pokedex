"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getTypeColor } from "@/lib/pokemon-utils";
import type { Pokemon } from "@/types/pokemon";

interface PokemonImageCardProps {
  pokemon: Pokemon;
}

export function PokemonImageCard({ pokemon }: PokemonImageCardProps) {
  const primaryType = pokemon.types[0]?.name || 'Normal';
  const gradientClass = getTypeColor(primaryType);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="relative overflow-hidden border-2 hover:border-red-500/50 transition-all h-full">
        <div className={`absolute inset-0 bg-linear-to-br ${gradientClass} opacity-10`}></div>
        
        <CardContent className="relative z-10 py-8 flex flex-col items-center justify-center min-h-[500px]">
          <div className="relative w-72 h-72 md:w-80 md:h-80 mb-6">
            <div className="absolute inset-0 bg-white/50 rounded-full blur-3xl"></div>
            <Image
              src={pokemon.image}
              alt={pokemon.name}
              fill
              className="object-contain relative z-10 drop-shadow-2xl"
              sizes="320px"
              priority
            />
          </div>
          
          <div className="text-center space-y-3">
            <span className="text-lg font-bold px-3 py-1.5 rounded bg-white/90 border border-gray-200/50 inline-block">
              <span className="bg-linear-to-r from-red-500 via-yellow-500 to-blue-500 bg-clip-text text-transparent">
                #{pokemon.pokedexId.toString().padStart(3, "0")}
              </span>
            </span>
            <h1 className="text-4xl md:text-5xl font-bold capitalize bg-linear-to-r from-red-600 via-yellow-500 to-blue-600 bg-clip-text text-transparent">
              {pokemon.name}
            </h1>
            <div className="flex flex-wrap gap-2 justify-center">
              {pokemon.types.map((type) => (
                <Badge
                  key={type.id}
                  variant="secondary"
                  className="capitalize font-semibold text-sm px-4 py-1.5"
                >
                  {type.name}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

