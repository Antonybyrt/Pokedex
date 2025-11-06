"use client";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, X } from "lucide-react";
import type { Type } from "@/types/pokemon";
import { motion } from "framer-motion";

interface PokemonFiltersProps {
  name: string;
  selectedTypes: number[];
  types: Type[];
  limit: number;
  onNameChange: (name: string) => void;
  onTypesChange: (types: number[]) => void;
  onLimitChange: (limit: number) => void;
}

export function PokemonFilters({
  name,
  selectedTypes,
  types,
  limit,
  onNameChange,
  onTypesChange,
  onLimitChange,
}: PokemonFiltersProps) {
  const toggleType = (typeId: number) => {
    if (selectedTypes.includes(typeId)) {
      onTypesChange(selectedTypes.filter((id) => id !== typeId));
    } else {
      onTypesChange([...selectedTypes, typeId]);
    }
  };

  const getTypeBadgeColor = (typeName: string, isSelected: boolean) => {
    if (isSelected) {
      return 'bg-gray-800 text-gray-100 border-gray-700 hover:bg-gray-700';
    }
    return 'bg-gray-900/40 text-gray-300 border-gray-700/50 hover:bg-gray-800/60 hover:border-gray-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-8 relative"
    >
      {/* Carte principale avec fond sombre discret */}
      <div className="relative overflow-hidden rounded-xl bg-gray-900/30 backdrop-blur-sm border border-gray-800/50 shadow-sm">
        <div className="relative p-6 space-y-5">
          {/* Section recherche et limit */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Input
                type="text"
                placeholder="Rechercher un pokémon..."
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-900/40 border border-gray-700/50 rounded-lg text-gray-200 placeholder:text-gray-500 focus:border-gray-600 focus:ring-1 focus:ring-gray-600/50 transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium text-gray-500 whitespace-nowrap">
                Par page:
              </label>
              <select
                value={limit}
                onChange={(e) => onLimitChange(Number(e.target.value))}
                className="px-3 py-2.5 bg-gray-900/40 border border-gray-700/50 rounded-lg text-gray-200 text-sm focus:border-gray-600 focus:ring-1 focus:ring-gray-600/50 transition-all cursor-pointer"
              >
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={150}>150</option>
              </select>
            </div>
          </div>

          {/* Section types */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Types</span>
              {selectedTypes.length > 0 && (
                <span className="px-2 py-0.5 bg-gray-800 text-gray-300 text-xs font-medium rounded-full">
                  {selectedTypes.length}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => {
                const isSelected = selectedTypes.includes(type.id);
                return (
                  <button
                    key={type.id}
                    onClick={() => toggleType(type.id)}
                    className="inline-block"
                  >
                    <Badge
                      variant={isSelected ? "default" : "outline"}
                      className={`cursor-pointer capitalize text-xs px-3 py-1 border transition-all ${getTypeBadgeColor(type.name, isSelected)}`}
                    >
                      {type.name}
                      {isSelected && (
                        <X className="ml-1.5 h-3 w-3 inline" />
                      )}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

