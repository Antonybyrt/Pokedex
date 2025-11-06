"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getTypeColor } from "@/lib/pokemon-utils";
import type { Pokemon } from "@/types/pokemon";

interface EvolutionCardProps {
  evolution: Pokemon;
  index: number;
}

export function EvolutionCard({ evolution, index }: EvolutionCardProps) {
  const evoType = evolution.types[0]?.name || 'Normal';
  const evoGradient = getTypeColor(evoType);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -12, scale: 1.05, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Link href={`/pokemon/${evolution.pokedexId}`}>
        <Card className="cursor-pointer transition-all h-full relative overflow-hidden group border-2 hover:border-red-500/50">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          <div className={`absolute inset-0 bg-linear-to-br ${evoGradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
          
          <CardHeader className="pb-3 relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold px-2 py-1 rounded bg-white/90 border border-gray-200/50">
                <span className="bg-linear-to-r from-red-500 via-yellow-500 to-blue-500 bg-clip-text text-transparent">
                  #{evolution.pokedexId.toString().padStart(3, "0")}
                </span>
              </span>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0 relative z-10">
            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-32 h-32 group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 bg-white/50 rounded-full blur-xl group-hover:bg-white/70 transition-colors"></div>
                <Image
                  src={evolution.image}
                  alt={evolution.name}
                  fill
                  className="object-contain relative z-10 drop-shadow-lg"
                  sizes="128px"
                />
              </div>
              <div className="text-center space-y-2 w-full">
                <h3 className="text-lg font-bold capitalize text-foreground group-hover:text-red-600 transition-colors">
                  {evolution.name}
                </h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {evolution.types.map((type) => (
                    <Badge
                      key={type.id}
                      variant="secondary"
                      className="capitalize font-semibold shadow-sm hover:shadow-md transition-shadow"
                    >
                      {type.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

