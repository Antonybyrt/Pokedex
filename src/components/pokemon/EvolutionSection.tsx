"use client";

import { motion } from "framer-motion";
import { EvolutionCard } from "./EvolutionCard";
import type { Pokemon } from "@/types/pokemon";

interface EvolutionSectionProps {
  evolutions: Pokemon[];
}

export function EvolutionSection({ evolutions }: EvolutionSectionProps) {
  if (evolutions.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-foreground">Évolutions</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {evolutions.map((evolution, index) => (
          <EvolutionCard key={evolution.pokedexId} evolution={evolution} index={index} />
        ))}
      </div>
    </motion.div>
  );
}

