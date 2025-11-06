"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTypeColor, formatPokemonStats } from "@/lib/pokemon-utils";
import type { Pokemon } from "@/types/pokemon";

interface PokemonStatsCardProps {
  pokemon: Pokemon;
}

export function PokemonStatsCard({ pokemon }: PokemonStatsCardProps) {
  const primaryType = pokemon.types[0]?.name || 'Normal';
  const gradientClass = getTypeColor(primaryType);
  const stats = formatPokemonStats(pokemon.stats);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="relative overflow-hidden border border-gray-800/50 bg-gray-900/30 backdrop-blur-sm h-full">
        <CardHeader className="pb-6">
          <CardTitle className="text-2xl font-bold text-gray-200">Statistiques</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => {
              const percentage = (stat.value / stat.max) * 100;
              return (
                <motion.div
                  key={stat.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="relative p-4 rounded-xl bg-gray-800/40 border border-gray-700/50 hover:border-gray-600/70 transition-all duration-300 hover:shadow-lg hover:shadow-gray-900/50">
                    <div className="absolute left-0 bottom-0 top-0 w-1.5 rounded-l-xl overflow-hidden">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${percentage}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                        className={`w-full bg-linear-to-t ${gradientClass} rounded-l-xl`}
                      />
                    </div>

                    <div className="pl-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          {stat.name}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-gray-100">
                            {stat.value}
                          </span>
                          <span className="text-xs text-gray-500 font-medium">
                            /{stat.max}
                          </span>
                        </div>
                      </div>

                      <div className="relative h-2 bg-gray-800/60 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.5, ease: "easeOut" }}
                          className={`h-full bg-linear-to-r ${gradientClass} rounded-full relative`}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </motion.div>
                      </div>

                      <div className="flex justify-end">
                        <span className="text-xs font-medium text-gray-500">
                          {Math.round(percentage)}%
                        </span>
                      </div>
                    </div>

                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

